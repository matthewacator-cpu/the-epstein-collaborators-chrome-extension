// --- TRUTH LENS ---
// v2.0 - Combined Corporate Sponsors & Jeffrey Epstein Connections
// Requires: truth_db.js loaded before this script in manifest.json

// --- CONFIG ---
const SCAN_INTERVAL = 2000;
const MIN_SIZE = 150;

// --- SCANNER ---
function scanAndReveal() {
    const images = document.getElementsByTagName('img');
    
    Array.from(images).forEach(img => {
        // 1. Skip small icons or already branded images
        if (img.width < MIN_SIZE || img.height < MIN_SIZE) return;
        if (img.parentElement.classList.contains('truth-wrapper')) return;

        // 2. Scan Context (Alt text, Title, nearby headers, nearby paragraphs)
        const context = gatherContext(img);

        // 3. Match against Database
        let bestMatch = null;
        for (const [key, data] of Object.entries(TRUTH_DB)) {
            // Check if any name variant matches the context
            const isMatch = data.names.some(name => context.includes(name.toLowerCase()));
            if (isMatch) {
                bestMatch = data;
                break; // Stop after finding the first match
            }
        }

        if (bestMatch) {
            applyTruthLens(img, bestMatch);
        }
    });
}

function gatherContext(img) {
    const altText = (img.alt || "").toLowerCase();
    const titleText = (img.title || "").toLowerCase();
    
    // Scan up to 2 levels of parents for text
    let nearbyText = "";
    let parent = img.parentElement;
    if (parent) {
        nearbyText += parent.innerText || "";
        // Check immediate sibling if parent has little text
        if (nearbyText.length < 50 && parent.previousElementSibling) {
            nearbyText += " " + (parent.previousElementSibling.innerText || "");
        }
    }
    
    return `${altText} ${titleText} ${nearbyText}`.toLowerCase();
}

// --- VISUALIZATION ---

function applyTruthLens(img, data) {
    // 1. Create Wrapper (to hold overlays)
    const wrapper = document.createElement('div');
    wrapper.classList.add('truth-wrapper');
    
    // Copy computed styles
    const style = window.getComputedStyle(img);
    wrapper.style.cssText = `
        width: ${style.width};
        height: ${style.height};
        margin: ${style.margin};
        float: ${style.float};
        position: relative; 
        display: ${style.display};
        vertical-align: ${style.verticalAlign};
    `;

    // Swap
    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);

    // 2. LAYER 1: Corporate Sponsors (Bottom Bar)
    if (data.corporate && data.corporate.length > 0) {
        const corpBar = document.createElement('div');
        corpBar.className = 'truth-corp-bar';
        
        data.corporate.forEach(corp => {
            const logo = document.createElement('img');
            // Try to load local asset, fallback to text if missing
            logo.src = chrome.runtime.getURL(`assets/${corp.logo}`); 
            logo.className = 'truth-corp-logo';
            logo.title = `${corp.name}: ${corp.amount}`;
            logo.onerror = () => { logo.style.display = 'none'; }; // Hide if missing
            corpBar.appendChild(logo);
        });
        
        // "SOLD" Tag
        const soldTag = document.createElement('div');
        soldTag.className = 'truth-tag-sold';
        soldTag.innerText = "SOLD";
        corpBar.appendChild(soldTag);

        wrapper.appendChild(corpBar);
    }

    // 3. LAYER 2: Epstein Connection (Top Right Warning)
    if (data.epstein) {
        const epsteinBadge = document.createElement('div');
        epsteinBadge.className = 'truth-epstein-badge';
        epsteinBadge.title = "Hover for Evidence";

        // Icon + Label
        epsteinBadge.innerHTML = `
            <span class="truth-icon">${data.epstein.icon}</span>
            <span class="truth-label">${data.epstein.type.toUpperCase()}</span>
        `;
        
        // --- DOSSIER TOOLTIP ---
        const dossier = document.createElement('div');
        dossier.className = 'truth-dossier';
        
        // Header
        dossier.innerHTML = `
            <div class="truth-dossier-header">CONNECTION FOUND</div>
            <div class="truth-dossier-summary">${data.epstein.summary}</div>
            <div class="truth-dossier-count">Count: ${data.epstein.count}</div>
            <hr class="truth-divider">
        `;

        // Evidence List
        data.epstein.evidence.forEach(ev => {
            const item = document.createElement('div');
            item.className = 'truth-evidence-item';
            item.innerHTML = `
                <span class="truth-ev-label">${ev.label}:</span>
                <a href="${ev.link}" target="_blank" class="truth-ev-link">${ev.val}</a>
            `;
            dossier.appendChild(item);
        });

        // Assemble
        epsteinBadge.appendChild(dossier);
        wrapper.appendChild(epsteinBadge);

        // Add a red border to the whole image
        img.style.border = "3px solid #ff4444";
    }
}

// --- TRIGGERS ---
window.addEventListener('load', scanAndReveal);
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(scanAndReveal, 100);
});
setInterval(scanAndReveal, SCAN_INTERVAL);
