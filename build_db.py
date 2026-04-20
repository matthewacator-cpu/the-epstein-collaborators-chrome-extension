import json
from pathlib import Path


REVIEWED_ON = "2026-04-20"
GENERIC_DONOR_SUMMARY = "Top donor-sector context in the current prototype dataset."
RECORD_NOTE = "Review the linked source packet before drawing broader conclusions."

DATABASE = {
    "Joe Biden": {
        "donor_sectors": [
            ("Securities & Investment", "generic_money.png"),
            ("Lawyers/Law Firms", "generic_money.png"),
            ("Real Estate", "generic_money.png"),
        ],
        "records": [],
    },
    "Kamala Harris": {
        "donor_sectors": [
            ("Lawyers/Law Firms", "generic_money.png"),
            ("TV/Movies/Music", "generic_money.png"),
            ("Securities & Investment", "generic_money.png"),
        ],
        "records": [],
    },
    "Donald Trump": {
        "donor_sectors": [
            ("Real Estate", "generic_money.png"),
            ("Casinos", "generic_money.png"),
            ("Small Individual Donors", "generic_money.png"),
        ],
        "records": [
            {
                "label": "Social-circle references",
                "category": "Public reporting",
                "icon": "📸",
                "summary": "Social-circle references and a reported 1997 flight appear in public-source materials.",
                "source_tier": "Mixed sources",
                "confidence": "reported",
                "dispute_note": "Association or inclusion in a contact list does not by itself establish wrongdoing.",
                "evidence": [
                    {
                        "label": "Flight Log",
                        "val": "Palm Beach to NY (1997)",
                        "link": "https://www.documentcloud.org/documents/21066248-epstein-flight-logs-released-in-usa-vs-maxwell",
                    },
                    {
                        "label": "Black Book",
                        "val": "14 Phone Numbers",
                        "link": "https://epsteinsblackbook.com/names/donald-trump",
                    },
                ],
            }
        ],
    },
    "J.D. Vance": {
        "aliases": ["JD Vance"],
        "donor_sectors": [
            ("Peter Thiel / Tech", "generic_money.png"),
            ("Oil & Gas", "generic_money.png"),
            ("Securities & Investment", "generic_money.png"),
        ],
        "records": [],
    },
    "Mitch McConnell": {
        "donor_sectors": [
            ("Blackstone", "blackstone.png"),
            ("Citigroup", "citigroup.png"),
            ("Peabody Energy", "peabody_energy.png"),
        ],
        "records": [],
    },
    "Chuck Schumer": {
        "donor_sectors": [
            ("Goldman Sachs", "goldman_sachs.png"),
            ("BlackRock", "blackrock.png"),
            ("Lockheed Martin", "lockheed_martin.png"),
        ],
        "records": [],
    },
    "Ted Cruz": {
        "donor_sectors": [
            ("Oil & Gas", "valero.png"),
            ("Club for Growth", "club_for_growth.png"),
            ("Koch Industries", "koch_industries.png"),
        ],
        "records": [],
    },
    "Bernie Sanders": {
        "donor_sectors": [
            ("Education", "generic_money.png"),
            ("Unions", "generic_money.png"),
            ("Retired", "generic_money.png"),
        ],
        "records": [],
    },
    "Lindsey Graham": {
        "donor_sectors": [
            ("Defense Aerospace", "lockheed_martin.png"),
            ("Funds", "generic_money.png"),
            ("Lawyers", "generic_money.png"),
        ],
        "records": [],
    },
    "Mitt Romney": {
        "donor_sectors": [
            ("Securities/Investment", "blackstone.png"),
            ("Bain Capital", "generic_money.png"),
            ("Real Estate", "generic_money.png"),
        ],
        "records": [],
    },
    "Elizabeth Warren": {
        "donor_sectors": [
            ("Education", "generic_money.png"),
            ("Lawyers", "generic_money.png"),
            ("Emily's List", "generic_money.png"),
        ],
        "records": [],
    },
    "Nancy Pelosi": {
        "donor_sectors": [
            ("Nvidia", "nvidia.png"),
            ("Alphabet", "alphabet.png"),
            ("Visa", "visa.png"),
        ],
        "records": [],
    },
    "Kevin McCarthy": {
        "donor_sectors": [
            ("Oil & Gas", "generic_money.png"),
            ("Insurance", "generic_money.png"),
            ("Real Estate", "generic_money.png"),
        ],
        "records": [],
    },
    "Alexandria Ocasio-Cortez": {
        "donor_sectors": [
            ("Small Donors", "generic_money.png"),
            ("Education", "generic_money.png"),
            ("Internet", "generic_money.png"),
        ],
        "records": [],
    },
    "Marjorie Taylor Greene": {
        "donor_sectors": [
            ("Retired", "generic_money.png"),
            ("Republican/Conservative", "generic_money.png"),
            ("Construction", "generic_money.png"),
        ],
        "records": [],
    },
    "Matt Gaetz": {
        "donor_sectors": [
            ("Real Estate", "generic_money.png"),
            ("Auto Dealers", "generic_money.png"),
            ("Health", "generic_money.png"),
        ],
        "records": [],
    },
    "Bill Clinton": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Flight-log references",
                "category": "Primary document",
                "icon": "✈️",
                "summary": "Public reporting cites multiple Epstein flight-log entries involving Clinton.",
                "source_tier": "Primary source",
                "confidence": "documented",
                "dispute_note": "Flight-log appearance alone does not establish criminal conduct.",
                "evidence": [
                    {
                        "label": "Flight Logs",
                        "val": "26 Trips (2001-2003)",
                        "link": "https://www.documentcloud.org/documents/21066248-epstein-flight-logs-released-in-usa-vs-maxwell",
                    },
                    {
                        "label": "Quote",
                        "val": "\"Known Jeff for 15 years\"",
                        "link": "https://nymag.com/nymetro/news/people/n_7912/",
                    },
                ],
            }
        ],
    },
    "Prince Andrew": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Civil case context",
                "category": "Court record",
                "icon": "⚖️",
                "summary": "Public court materials and reporting document the Giuffre case and settlement.",
                "source_tier": "Primary source",
                "confidence": "documented",
                "evidence": [
                    {
                        "label": "Lawsuit",
                        "val": "Giuffre v. Prince Andrew",
                        "link": "https://www.courtlistener.com/docket/6082210/giuffre-v-prince-andrew/",
                    },
                    {
                        "label": "Photo",
                        "val": "Inside Maxwell's Home",
                        "link": "https://www.bbc.com/news/uk-58435132",
                    },
                ],
            }
        ],
    },
    "Bill Gates": {
        "donor_sectors": [("Microsoft", "generic_money.png")],
        "records": [
            {
                "label": "Meeting reporting",
                "category": "Secondary reporting",
                "icon": "🤝",
                "summary": "Reporting describes multiple meetings with Epstein after his conviction.",
                "source_tier": "Secondary reporting",
                "confidence": "reported",
                "dispute_note": "The presence of meetings does not, by itself, establish participation in Epstein's crimes.",
                "evidence": [
                    {
                        "label": "NYT Report",
                        "val": "Meetings in 2011, 2013",
                        "link": "https://www.nytimes.com/2019/10/12/business/jeffrey-epstein-bill-gates.html",
                    },
                    {
                        "label": "Flight Reporting",
                        "val": "Teterboro to Palm Beach",
                        "link": "https://www.dailymail.co.uk/news/article-7350469/Bill-Gates-flew-Jeffrey-Epsteins-Lolita-Express-2013-years-pedophile-jailed.html",
                    },
                ],
            }
        ],
    },
    "Ehud Barak": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Mansion-visit reporting",
                "category": "Photo reporting",
                "icon": "🏠",
                "summary": "Published reporting includes photos described as visits to Epstein's mansion.",
                "source_tier": "Secondary reporting",
                "confidence": "reported",
                "dispute_note": "Published photos and reporting still require contextual reading.",
                "evidence": [
                    {
                        "label": "Photos",
                        "val": "Entering Mansion (2016)",
                        "link": "https://www.dailymail.co.uk/news/article-7250009/Ehud-Barak-hiding-face-entering-Jeffrey-Epsteins-mansion.html",
                    }
                ],
            }
        ],
    },
    "Alan Dershowitz": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Legal representation",
                "category": "Legal context",
                "icon": "📜",
                "summary": "Public reporting and case materials document his legal representation of Epstein.",
                "source_tier": "Secondary reporting",
                "confidence": "documented",
                "dispute_note": "The public allegations tied to this reporting were disputed.",
                "evidence": [
                    {
                        "label": "Court Context",
                        "val": "Negotiated Non-Prosecution",
                        "link": "https://www.miamiherald.com/news/local/crime/article219494960.html",
                    }
                ],
            }
        ],
    },
    "Kevin Spacey": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Flight-log reporting",
                "category": "Secondary reporting",
                "icon": "✈️",
                "summary": "Coverage tied him to an Africa trip discussed in Epstein flight-log reporting.",
                "source_tier": "Secondary reporting",
                "confidence": "reported",
                "dispute_note": "Reporting on shared travel should not be treated as proof of criminal conduct.",
                "evidence": [
                    {
                        "label": "Flight Log",
                        "val": "Africa Tour w/ Clinton",
                        "link": "https://gawker.com/flight-logs-put-clinton-spacey-together-on-epsteins-p-1681387321",
                    }
                ],
            }
        ],
    },
    "Chris Tucker": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Flight-log reporting",
                "category": "Secondary reporting",
                "icon": "✈️",
                "summary": "Coverage tied him to an Africa trip discussed in Epstein flight-log reporting.",
                "source_tier": "Secondary reporting",
                "confidence": "reported",
                "dispute_note": "Reporting on shared travel should not be treated as proof of criminal conduct.",
                "evidence": [
                    {
                        "label": "Flight Log",
                        "val": "Africa Tour w/ Clinton",
                        "link": "https://gawker.com/flight-logs-put-clinton-spacey-together-on-epsteins-p-1681387321",
                    }
                ],
            }
        ],
    },
    "Larry Summers": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Funding context",
                "category": "Institutional reporting",
                "icon": "🤝",
                "summary": "Public reporting covers Epstein funding and Harvard-related context.",
                "source_tier": "Secondary reporting",
                "confidence": "reported",
                "dispute_note": "Institutional funding context still needs careful reading and timeline review.",
                "evidence": [
                    {
                        "label": "Funding",
                        "val": "Epstein funded Harvard work",
                        "link": "https://www.thecrimson.com/article/2003/6/5/summers-defends-funding-from-donor-university/",
                    }
                ],
            }
        ],
    },
    "Woody Allen": {
        "donor_sectors": [],
        "records": [
            {
                "label": "Calendar reporting",
                "category": "Secondary reporting",
                "icon": "🍷",
                "summary": "News reporting described calendar entries and social contact references.",
                "source_tier": "Secondary reporting",
                "confidence": "reported",
                "dispute_note": "Calendar or contact references alone do not establish wrongdoing.",
                "evidence": [
                    {
                        "label": "Calendar",
                        "val": "Scheduled Dinner",
                        "link": "https://www.nytimes.com/2019/08/29/nyregion/jeffrey-epstein-social-contacts.html",
                    }
                ],
            }
        ],
    },
}

TITLE_ALIASES = {
    "Joe Biden": ["president biden"],
    "Donald Trump": ["president trump"],
    "Bill Clinton": ["president clinton"],
    "Mitch McConnell": ["senator mcconnell"],
    "Chuck Schumer": ["senator schumer"],
    "Ted Cruz": ["senator cruz"],
}


def build_names(name, data):
    names = [name.lower()]
    names.extend(TITLE_ALIASES.get(name, []))
    names.extend(alias.lower() for alias in data.get("aliases", []))
    return sorted(set(names), key=len, reverse=True)


def build_overview(name, data):
    donor_count = len(data["donor_sectors"])
    record_count = len(data["records"])
    if donor_count and record_count:
        return (
            f"{name} is included in the prototype memory index with donor-sector context "
            "and linked public-record references."
        )
    if donor_count:
        return f"{name} is included in the prototype donor-context index."
    if record_count:
        return f"{name} is included in the prototype public-record context index."
    return f"{name} is included in the prototype memory index."


def build_donor_sectors(data):
    sectors = []
    for company, logo in data["donor_sectors"]:
        sectors.append({
            "name": company,
            "logo": logo,
            "amount": "Top sector",
        })
    return sectors


def build_records(data):
    records = []
    for record in data["records"]:
        records.append({
            "label": record["label"],
            "category": record["category"],
            "icon": record.get("icon", "•"),
            "summary": record["summary"],
            "sourceTier": record["source_tier"],
            "confidence": record["confidence"],
            "reviewedOn": record.get("reviewed_on", REVIEWED_ON),
            "disputeNote": record.get("dispute_note"),
            "evidence": record["evidence"],
        })
    return records


def generate_js():
    output = {}
    for name, data in DATABASE.items():
        donor_sectors = build_donor_sectors(data)
        records = build_records(data)
        key = name.lower().replace(" ", "_").replace(".", "")

        output[key] = {
            "displayName": name,
            "names": build_names(name, data),
            "overview": build_overview(name, data),
            "reviewedOn": REVIEWED_ON,
            "donorSummary": GENERIC_DONOR_SUMMARY if donor_sectors else None,
            "notes": [RECORD_NOTE] if records else [],
            "donorSectors": donor_sectors,
            "records": records,
        }

    js_output = "const TRUTH_DB = " + json.dumps(output, ensure_ascii=False, indent=2) + ";\n"
    output_path = Path(__file__).with_name("truth_db.js")
    output_path.write_text(js_output, encoding="utf-8")
    print(f"Generated truth_db.js with {len(output)} entries.")


if __name__ == "__main__":
    generate_js()
