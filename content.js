// --- TRUTH LENS ---
// v2.2 - Memory-first public-context overlays.
// Requires: truth_db.js loaded before this script in manifest.json.

const MIN_IMAGE_SIZE = 150;
const RESCAN_DELAY = 200;
const STORAGE_KEY = "truthLensMemory";
const processedImages = new WeakSet();
const seenThisPage = new Set();

let memoryState = { profiles: {} };
let sidebarElements = null;
let activeProfileKey = null;

function normalizeText(value) {
    return String(value || "")
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .replace(/\s+/g, " ");
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsName(context, candidate) {
    const normalizedCandidate = normalizeText(candidate);
    if (!normalizedCandidate || !normalizedCandidate.includes(" ")) {
        return false;
    }

    const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(normalizedCandidate)}([^a-z0-9]|$)`);
    return pattern.test(context);
}

function gatherContext(img) {
    const chunks = [
        img.alt,
        img.title,
        img.getAttribute("aria-label"),
        img.closest("figure")?.innerText,
        img.closest("article")?.querySelector("h1, h2, h3")?.innerText,
        img.parentElement?.innerText,
        img.parentElement?.previousElementSibling?.innerText,
        img.parentElement?.nextElementSibling?.innerText,
    ];

    return normalizeText(chunks.filter(Boolean).join(" ").slice(0, 3000));
}

function findBestMatch(context) {
    let bestMatch = null;
    let bestScore = 0;

    for (const [key, data] of Object.entries(TRUTH_DB)) {
        for (const name of data.names || []) {
            const normalizedName = normalizeText(name);
            if (normalizedName.length <= bestScore || !containsName(context, normalizedName)) {
                continue;
            }

            bestMatch = {
                key,
                data,
                matchedName: name,
            };
            bestScore = normalizedName.length;
        }
    }

    return bestMatch;
}

function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
        element.className = className;
    }
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

function pluralize(count, singular, plural) {
    return `${count} ${count === 1 ? singular : plural}`;
}

function formatDate(value) {
    if (!value) {
        return "Unreviewed";
    }

    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(date);
}

function getStorageArea() {
    if (chrome?.storage?.local) {
        return chrome.storage.local;
    }
    return null;
}

async function loadMemoryState() {
    const storage = getStorageArea();
    if (!storage) {
        memoryState = { profiles: {} };
        return memoryState;
    }

    const result = await storage.get(STORAGE_KEY);
    memoryState = result[STORAGE_KEY] || { profiles: {} };
    if (!memoryState.profiles) {
        memoryState.profiles = {};
    }
    return memoryState;
}

async function persistMemoryState() {
    const storage = getStorageArea();
    if (!storage) {
        return;
    }

    await storage.set({ [STORAGE_KEY]: memoryState });
}

function getProfileMemory(profileKey) {
    return {
        seenCount: 0,
        saved: false,
        firstSeenAt: null,
        lastSeenAt: null,
        lastSeenHost: null,
        ...(memoryState.profiles[profileKey] || {}),
    };
}

async function rememberProfileExposure(profileKey) {
    let profile = getProfileMemory(profileKey);
    if (!seenThisPage.has(profileKey)) {
        const now = new Date().toISOString();
        profile = {
            ...profile,
            seenCount: profile.seenCount + 1,
            firstSeenAt: profile.firstSeenAt || now,
            lastSeenAt: now,
            lastSeenHost: window.location.hostname,
        };
        memoryState.profiles[profileKey] = profile;
        seenThisPage.add(profileKey);
        await persistMemoryState();
    }
    return profile;
}

async function setProfileSaved(profileKey, saved) {
    const profile = {
        ...getProfileMemory(profileKey),
        saved,
    };
    memoryState.profiles[profileKey] = profile;
    await persistMemoryState();
    refreshProfileState(profileKey);
    return profile;
}

function createChip(label, variant) {
    const chip = createElement("span", `truth-chip${variant ? ` truth-chip-${variant}` : ""}`, label);
    return chip;
}

function createButton(label, className, onClick) {
    const button = createElement("button", className, label);
    button.type = "button";
    button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        onClick();
    });
    return button;
}

function buildMemoryLabel(profileMemory) {
    if (profileMemory.saved) {
        return "SAVED";
    }
    if (profileMemory.seenCount > 1) {
        return `SEEN ${profileMemory.seenCount}X`;
    }
    return "";
}

function createChipRow(match, profileMemory) {
    const row = createElement("div", "truth-chip-row");
    const openButton = createButton("OPEN DOSSIER", "truth-chip-button truth-chip-button-primary", () => {
        openSidebar(match.key);
    });
    const memoryLabel = buildMemoryLabel(profileMemory);

    row.appendChild(openButton);
    row.appendChild(createChip(pluralize(match.data.donorSectors.length || 0, "DONOR", "DONORS"), "neutral"));

    if (match.data.records.length) {
        row.appendChild(createChip(pluralize(match.data.records.length, "RECORD", "RECORDS"), "signal"));
    }

    if (memoryLabel) {
        const memoryChip = createButton(memoryLabel, "truth-chip-button truth-chip-button-secondary", () => {
            openSidebar(match.key);
        });
        memoryChip.dataset.role = "memory-chip";
        row.appendChild(memoryChip);
    }

    return row;
}

function createContextBar(match) {
    if (!match.data.donorSectors?.length) {
        return null;
    }

    const contextBar = createElement("div", "truth-context-bar");
    match.data.donorSectors.forEach((sector) => {
        const item = createElement("div", "truth-context-item");
        const logo = document.createElement("img");
        const fallback = createElement("span", "truth-context-fallback", sector.name);

        logo.src = chrome.runtime.getURL(`assets/${sector.logo}`);
        logo.className = "truth-context-logo";
        logo.alt = "";
        logo.title = `${sector.name}: ${sector.amount}`;
        logo.addEventListener("error", () => {
            logo.hidden = true;
            fallback.hidden = false;
        }, { once: true });

        fallback.hidden = true;
        item.title = `${sector.name}: ${sector.amount}`;
        item.append(logo, fallback);
        item.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            openSidebar(match.key);
        });
        contextBar.appendChild(item);
    });

    contextBar.appendChild(createElement("div", "truth-source-badge", "DONOR PROFILE"));
    return contextBar;
}

function createRecordBadge(match) {
    if (!match.data.records.length) {
        return null;
    }

    const badge = createButton(pluralize(match.data.records.length, "RECORD", "RECORDS"), "truth-record-badge", () => {
        openSidebar(match.key);
    });
    return badge;
}

function ensureSidebar() {
    if (sidebarElements) {
        return sidebarElements;
    }

    const backdrop = createElement("div", "truth-sidebar-backdrop");
    const panel = createElement("aside", "truth-sidebar");
    const header = createElement("div", "truth-sidebar-header");
    const titleBlock = createElement("div", "truth-sidebar-title-block");
    const kicker = createElement("div", "truth-sidebar-kicker", "TRUTH LENS MEMORY");
    const title = createElement("div", "truth-sidebar-title");
    const subtitle = createElement("div", "truth-sidebar-subtitle");
    const actions = createElement("div", "truth-sidebar-actions");
    const saveButton = createButton("SAVE TO MEMORY", "truth-sidebar-save", () => {
        if (!activeProfileKey) {
            return;
        }
        const current = getProfileMemory(activeProfileKey);
        void setProfileSaved(activeProfileKey, !current.saved);
    });
    const closeButton = createButton("CLOSE", "truth-sidebar-close", closeSidebar);
    const body = createElement("div", "truth-sidebar-body");

    titleBlock.append(kicker, title, subtitle);
    actions.append(saveButton, closeButton);
    header.append(titleBlock, actions);
    panel.append(header, body);
    document.documentElement.append(backdrop, panel);

    backdrop.addEventListener("click", closeSidebar);

    sidebarElements = {
        backdrop,
        panel,
        title,
        subtitle,
        body,
        saveButton,
    };
    return sidebarElements;
}

function renderMetaGrid(match, profileMemory) {
    const grid = createElement("div", "truth-meta-grid");
    const cards = [
        ["Reviewed", formatDate(match.data.reviewedOn)],
        ["Seen", String(profileMemory.seenCount || 1)],
        ["Pinned", profileMemory.saved ? "Yes" : "No"],
        ["Records", String(match.data.records.length)],
        ["Donors", String(match.data.donorSectors.length)],
    ];

    cards.forEach(([label, value]) => {
        const card = createElement("div", "truth-meta-card");
        card.append(createElement("div", "truth-meta-label", label), createElement("div", "truth-meta-value", value));
        grid.appendChild(card);
    });

    return grid;
}

function renderDonorSection(match) {
    const section = createElement("section", "truth-sidebar-section");
    section.append(
        createElement("h2", "truth-section-title", "Donor Context"),
        createElement("p", "truth-section-copy", match.data.donorSummary || "No donor-sector summary in this profile.")
    );

    if (!match.data.donorSectors.length) {
        section.appendChild(createElement("div", "truth-empty-state", "No donor-sector entries in this prototype profile."));
        return section;
    }

    const list = createElement("div", "truth-donor-list");
    match.data.donorSectors.forEach((sector) => {
        const row = createElement("div", "truth-donor-row");
        const logo = document.createElement("img");
        const text = createElement("div", "truth-donor-text");

        logo.src = chrome.runtime.getURL(`assets/${sector.logo}`);
        logo.className = "truth-donor-logo";
        logo.alt = "";
        logo.addEventListener("error", () => {
            logo.hidden = true;
        }, { once: true });

        text.append(
            createElement("div", "truth-donor-name", sector.name),
            createElement("div", "truth-donor-amount", sector.amount)
        );
        row.append(logo, text);
        list.appendChild(row);
    });

    section.appendChild(list);
    return section;
}

function renderRecordSection(match) {
    const section = createElement("section", "truth-sidebar-section");
    section.append(
        createElement("h2", "truth-section-title", "Record Packet"),
        createElement("p", "truth-section-copy", "These source packets are meant to help the user remember context, not replace the underlying reporting.")
    );

    if (!match.data.records.length) {
        section.appendChild(createElement("div", "truth-empty-state", "No public-record packets in this profile."));
        return section;
    }

    match.data.records.forEach((record) => {
        const card = createElement("article", "truth-record-card");
        const top = createElement("div", "truth-record-top");
        const label = createElement("div", "truth-record-label");
        const summary = createElement("p", "truth-record-summary", record.summary);
        const meta = createElement("div", "truth-record-meta");

        label.append(
            createElement("span", "truth-record-icon", record.icon || "•"),
            createElement("span", "truth-record-title", record.label)
        );
        top.append(label, createElement("span", "truth-record-category", record.category));

        [
            record.sourceTier,
            `Confidence: ${record.confidence}`,
            `Reviewed ${formatDate(record.reviewedOn)}`,
        ].forEach((item) => {
            meta.appendChild(createChip(item, "neutral"));
        });

        card.append(top, summary, meta);

        if (record.disputeNote) {
            card.appendChild(createElement("div", "truth-dispute-note", record.disputeNote));
        }

        const evidenceList = createElement("div", "truth-evidence-list");
        record.evidence.forEach((ev) => {
            const link = createElement("a", "truth-evidence-link");
            const labelText = createElement("span", "truth-evidence-link-label", ev.label);
            const valueText = createElement("span", "truth-evidence-link-value", ev.val);

            link.href = ev.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.append(labelText, valueText);
            evidenceList.appendChild(link);
        });
        card.appendChild(evidenceList);
        section.appendChild(card);
    });

    return section;
}

function renderMemorySection(match, profileMemory) {
    const section = createElement("section", "truth-sidebar-section");
    section.append(
        createElement("h2", "truth-section-title", "Memory"),
        createElement(
            "p",
            "truth-section-copy",
            "Save a profile when you want it to reappear as a reminder instead of dissolving into the next news cycle."
        )
    );

    const memoryCard = createElement("div", "truth-memory-card");
    memoryCard.append(
        createElement("div", "truth-memory-line", `Seen ${profileMemory.seenCount || 1} time(s) across pages.`),
        createElement("div", "truth-memory-line", profileMemory.saved ? "Pinned to memory." : "Not pinned yet."),
        createElement(
            "div",
            "truth-memory-line",
            profileMemory.lastSeenAt
                ? `Last seen on ${profileMemory.lastSeenHost || "this site"} at ${new Date(profileMemory.lastSeenAt).toLocaleString()}.`
                : "No last-seen record yet."
        ),
        createElement("div", "truth-memory-line", `Matched here as: ${match.matchedName}`)
    );
    section.appendChild(memoryCard);

    if (match.data.notes?.length) {
        const noteList = createElement("div", "truth-note-list");
        match.data.notes.forEach((note) => {
            noteList.appendChild(createElement("div", "truth-note-chip", note));
        });
        section.appendChild(noteList);
    }

    return section;
}

function renderSidebar(profileKey) {
    const match = {
        key: profileKey,
        data: TRUTH_DB[profileKey],
        matchedName: TRUTH_DB[profileKey].names[0],
    };
    const profileMemory = getProfileMemory(profileKey);
    const { backdrop, panel, title, subtitle, body, saveButton } = ensureSidebar();

    activeProfileKey = profileKey;
    title.textContent = match.data.displayName;
    subtitle.textContent = `${window.location.hostname} | Reviewed ${formatDate(match.data.reviewedOn)}`;
    saveButton.textContent = profileMemory.saved ? "REMOVE FROM MEMORY" : "SAVE TO MEMORY";
    body.replaceChildren(
        createElement("p", "truth-sidebar-overview", match.data.overview),
        renderMetaGrid(match, profileMemory),
        renderMemorySection(match, profileMemory),
        renderRecordSection(match),
        renderDonorSection(match)
    );

    backdrop.classList.add("truth-sidebar-backdrop-visible");
    panel.classList.add("truth-sidebar-visible");
}

function openSidebar(profileKey) {
    renderSidebar(profileKey);
}

function closeSidebar() {
    if (!sidebarElements) {
        return;
    }
    activeProfileKey = null;
    sidebarElements.backdrop.classList.remove("truth-sidebar-backdrop-visible");
    sidebarElements.panel.classList.remove("truth-sidebar-visible");
}

function refreshProfileState(profileKey) {
    const profileMemory = getProfileMemory(profileKey);
    document.querySelectorAll(`.truth-wrapper[data-truth-lens-key="${profileKey}"]`).forEach((wrapper) => {
        const chip = wrapper.querySelector("[data-role='memory-chip']");
        const label = buildMemoryLabel(profileMemory);

        if (chip && !label) {
            chip.remove();
            return;
        }

        if (chip && label) {
            chip.textContent = label;
            return;
        }

        if (!chip && label) {
            const row = wrapper.querySelector(".truth-chip-row");
            if (row) {
                const memoryChip = createButton(label, "truth-chip-button truth-chip-button-secondary", () => {
                    openSidebar(profileKey);
                });
                memoryChip.dataset.role = "memory-chip";
                row.appendChild(memoryChip);
            }
        }
    });

    if (activeProfileKey === profileKey) {
        renderSidebar(profileKey);
    }
}

function applyTruthLens(img, match, profileMemory) {
    const rect = img.getBoundingClientRect();
    if (rect.width < MIN_IMAGE_SIZE || rect.height < MIN_IMAGE_SIZE) {
        return false;
    }

    const wrapper = createElement("div", "truth-wrapper");
    wrapper.dataset.truthLensKey = match.key;
    if (match.data.records.length) {
        wrapper.classList.add("truth-has-record");
    }

    const style = window.getComputedStyle(img);
    wrapper.style.width = `${rect.width}px`;
    wrapper.style.height = `${rect.height}px`;
    wrapper.style.margin = style.margin;
    wrapper.style.float = style.float;
    wrapper.style.display = style.display === "inline" ? "inline-block" : style.display;
    wrapper.style.verticalAlign = style.verticalAlign;

    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);
    img.classList.add("truth-image");

    const chipRow = createChipRow(match, profileMemory);
    const contextBar = createContextBar(match);
    const recordBadge = createRecordBadge(match);

    wrapper.appendChild(chipRow);
    if (contextBar) {
        wrapper.appendChild(contextBar);
    }
    if (recordBadge) {
        wrapper.appendChild(recordBadge);
    }

    return true;
}

async function scanImage(img) {
    if (processedImages.has(img) || img.closest(".truth-wrapper")) {
        return;
    }

    if (!img.complete) {
        img.addEventListener("load", () => {
            void scanImage(img);
        }, { once: true });
        return;
    }

    const context = gatherContext(img);
    const match = findBestMatch(context);
    if (!match) {
        return;
    }

    const profileMemory = await rememberProfileExposure(match.key);
    if (applyTruthLens(img, match, profileMemory)) {
        processedImages.add(img);
    }
}

function scanAndReveal() {
    document.querySelectorAll("img").forEach((img) => {
        void scanImage(img);
    });
}

let scanTimeout;
function scheduleScan() {
    clearTimeout(scanTimeout);
    scanTimeout = setTimeout(scanAndReveal, RESCAN_DELAY);
}

window.addEventListener("load", () => {
    scanAndReveal();
});
window.addEventListener("scroll", scheduleScan, { passive: true });

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeSidebar();
    }
});

const observer = new MutationObserver(scheduleScan);
observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
});

void loadMemoryState().then(scanAndReveal);
