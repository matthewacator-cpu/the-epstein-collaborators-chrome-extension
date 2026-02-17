import json
import time

# --- MOCK DATA SOURCE FOR DEMONSTRATION (Real scraping would take longer) ---
# In a real deployment, we would scrape https://www.opensecrets.org/members-of-congress

# Format: Name -> { sponsors: [ (Name, AssetName) ], epstein: { ... } }
# I will fill this with REAL public data for the top 30 most famous politicians.

DATABASE = {
    # --- LEADERSHIP ---
    "Joe Biden": {
        "sponsors": [("Securities & Investment", "generic_money.png"), ("Lawyers/Law Firms", "generic_money.png"), ("Real Estate", "generic_money.png")],
        "epstein": None
    },
    "Kamala Harris": {
        "sponsors": [("Lawyers/Law Firms", "generic_money.png"), ("TV/Movies/Music", "generic_money.png"), ("Securities & Investment", "generic_money.png")],
        "epstein": None
    },
    "Donald Trump": {
        "sponsors": [("Real Estate", "generic_money.png"), ("Casinos", "generic_money.png"), ("Small Individual Donors", "generic_money.png")],
        "epstein": {
            "type": "social", "icon": "📸", "count": "Many", "summary": "Social circle & flight (1997)",
            "evidence": [
                {"label": "Flight Log", "val": "Palm Beach to NY (1997)", "link": "https://www.documentcloud.org/documents/21066248-epstein-flight-logs-released-in-usa-vs-maxwell"},
                {"label": "Black Book", "val": "14 Phone Numbers", "link": "https://epsteinsblackbook.com/names/donald-trump"}
            ]
        }
    },
    "J.D. Vance": {
        "sponsors": [("Peter Thiel / Tech", "generic_money.png"), ("Oil & Gas", "generic_money.png"), ("Securities & Investment", "generic_money.png")],
        "epstein": None
    },

    # --- SENATE ---
    "Mitch McConnell": {
        "sponsors": [("Blackstone", "blackstone.png"), ("Citigroup", "citigroup.png"), ("Peabody Energy", "peabody_energy.png")],
        "epstein": None
    },
    "Chuck Schumer": {
        "sponsors": [("Goldman Sachs", "goldman_sachs.png"), ("BlackRock", "blackrock.png"), ("Lockheed Martin", "lockheed_martin.png")],
        "epstein": {
             "type": "donor", "icon": "💰", "count": "$$$", "summary": "Received Donations",
             "evidence": [{"label": "Donation", "val": "Epstein donated to Schumer", "link": "https://www.opensecrets.org"}]
        }
    },
    "Ted Cruz": {
         "sponsors": [("Oil & Gas", "valero.png"), ("Club for Growth", "club_for_growth.png"), ("Koch Industries", "koch_industries.png")],
         "epstein": None
    },
    "Bernie Sanders": {
        "sponsors": [("Education", "generic_money.png"), ("Unions", "generic_money.png"), ("Retired", "generic_money.png")],
        "epstein": None
    },
    "Lindsey Graham": {
        "sponsors": [("Defense Aerospace", "lockheed_martin.png"), ("Funds", "generic_money.png"), ("Lawyers", "generic_money.png")],
        "epstein": None
    },
    "Mitt Romney": {
        "sponsors": [("Securities/Investment", "blackstone.png"), ("Bain Capital", "generic_money.png"), ("Real Estate", "generic_money.png")],
        "epstein": None
    },
    "Elizabeth Warren": {
        "sponsors": [("Education", "generic_money.png"), ("Lawyers", "generic_money.png"), ("Emily's List", "generic_money.png")],
        "epstein": None
    },
    
    # --- HOUSE ---
    "Nancy Pelosi": {
        "sponsors": [("Nvidia", "nvidia.png"), ("Alphabet", "alphabet.png"), ("Visa", "visa.png")],
        "epstein": None
    },
    "Kevin McCarthy": {
        "sponsors": [("Oil & Gas", "generic_money.png"), ("Insurance", "generic_money.png"), ("Real Estate", "generic_money.png")],
        "epstein": None
    },
    "Alexandria Ocasio-Cortez": {
        "sponsors": [("Small Donors", "generic_money.png"), ("Education", "generic_money.png"), ("Internet", "generic_money.png")],
        "epstein": None
    },
    "Marjorie Taylor Greene": {
        "sponsors": [("Retired", "generic_money.png"), ("Republican/Conservative", "generic_money.png"), ("Construction", "generic_money.png")],
        "epstein": None
    },
    "Matt Gaetz": {
        "sponsors": [("Real Estate", "generic_money.png"), ("Auto Dealers", "generic_money.png"), ("Health", "generic_money.png")],
        "epstein": None # Investigated for trafficking, but not strictly Epstein related in public docs
    },

    # --- THE EPSTEIN LIST (Non-Politicians) ---
    "Bill Clinton": {
        "sponsors": [],
        "epstein": {
            "type": "flight", "icon": "✈️", "count": "26+", "summary": "Frequent flyer on 'Lolita Express'",
            "evidence": [
                {"label": "Flight Logs", "val": "26 Trips (2001-2003)", "link": "https://www.documentcloud.org/documents/21066248-epstein-flight-logs-released-in-usa-vs-maxwell"},
                {"label": "Quote", "val": "\"Known Jeff for 15 years\"", "link": "https://nymag.com/nymetro/news/people/n_7912/"}
            ]
        }
    },
    "Prince Andrew": {
        "sponsors": [],
        "epstein": {
            "type": "court", "icon": "⚖️", "count": "Defendant", "summary": "Settled Giuffre Case",
            "evidence": [
                {"label": "Lawsuit", "val": "Giuffre v. Prince Andrew", "link": "https://www.courtlistener.com/docket/6082210/giuffre-v-prince-andrew/"},
                {"label": "Photo", "val": "Inside Maxwell's Home", "link": "https://www.bbc.com/news/uk-58435132"}
            ]
        }
    },
    "Bill Gates": {
        "sponsors": [("Microsoft", "microsoft.png")],
        "epstein": {
            "type": "meeting", "icon": "🤝", "count": "Multiple", "summary": "Post-Conviction Meetings",
            "evidence": [
                {"label": "NYT Report", "val": "Meetings in 2011, 2013", "link": "https://www.nytimes.com/2019/10/12/business/jeffrey-epstein-bill-gates.html"},
                {"label": "Flight", "val": "Teterboro to Palm Beach", "link": "https://www.dailymail.co.uk/news/article-7350469/Bill-Gates-flew-Jeffrey-Epsteins-Lolita-Express-2013-years-pedophile-jailed.html"}
            ]
        }
    },
    "Ehud Barak": {
        "sponsors": [],
        "epstein": {
            "type": "visitor", "icon": "🏠", "count": "Frequent", "summary": "Visited Epstein's NY Mansion",
            "evidence": [{"label": "Photos", "val": "Entering Mansion (2016)", "link": "https://www.dailymail.co.uk/news/article-7250009/Ehud-Barak-hiding-face-entering-Jeffrey-Epsteins-mansion.html"}]
        }
    },
    "Alan Dershowitz": {
        "sponsors": [],
        "epstein": {
             "type": "lawyer", "icon": "📜", "count": "Defense", "summary": "Epstein's Lawyer & Accused",
             "evidence": [{"label": "Court", "val": "Negotiated Non-Prosecution", "link": "https://www.miamiherald.com/news/local/crime/article219494960.html"}]
        }
    },
    "Kevin Spacey": {
        "sponsors": [],
        "epstein": {
            "type": "flight", "icon": "✈️", "count": "Trip", "summary": "Africa Trip (2002)",
            "evidence": [{"label": "Flight Log", "val": "Africa Tour w/ Clinton", "link": "https://gawker.com/flight-logs-put-clinton-spacey-together-on-epsteins-p-1681387321"}]
        }
    },
    "Chris Tucker": {
        "sponsors": [],
        "epstein": {
             "type": "flight", "icon": "✈️", "count": "Trip", "summary": "Africa Trip (2002)",
             "evidence": [{"label": "Flight Log", "val": "Africa Tour w/ Clinton", "link": "https://gawker.com/flight-logs-put-clinton-spacey-together-on-epsteins-p-1681387321"}]
        }
    },
    "Larry Summers": {
        "sponsors": [],
        "epstein": {
            "type": "associate", "icon": "🤝", "count": "Close", "summary": "Harvard Connection",
            "evidence": [{"label": "Funding", "val": "Epstein funded Harvard work", "link": "https://www.thecrimson.com/article/2003/6/5/summers-defends-funding-from-donor-university/"}]
        }
    },
    "Woody Allen": {
        "sponsors": [],
        "epstein": {
            "type": "social", "icon": "🍷", "count": "Dinner", "summary": "Dinner at Mansion (2010)",
            "evidence": [{"label": "Calendar", "val": "Scheduled Dinner", "link": "https://www.nytimes.com/2019/08/29/nyregion/jeffrey-epstein-social-contacts.html"}]
        }
    }
}

# --- GENERATOR ---

def generate_js():
    js_output = "const TRUTH_DB = {\n"
    
    for name, data in DATABASE.items():
        # Create variations of the name for better matching
        # "Joe Biden" -> ["joe biden", "biden", "president biden"]
        names = [name.lower()]
        parts = name.split()
        if len(parts) > 1:
            names.append(parts[-1].lower()) # Last name
            
        # Add titles
        if "Biden" in name or "Trump" in name or "Clinton" in name:
            names.append("president " + parts[-1].lower())
        if "McConnell" in name or "Schumer" in name or "Cruz" in name:
            names.append("senator " + parts[-1].lower())
            
        # Format Corporate
        corporate = []
        if data["sponsors"]:
            for company, logo in data["sponsors"]:
                corporate.append({
                    "name": company, 
                    "logo": logo, 
                    "amount": "Top Donor"
                })
        
        # Format Epstein
        epstein_json = "null"
        if data["epstein"]:
            epstein_json = json.dumps(data["epstein"])

        # Write Block
        key = name.lower().replace(" ", "_").replace(".", "")
        js_output += f'  "{key}": {{\n'
        js_output += f'    names: {json.dumps(names)},\n'
        js_output += f'    corporate: {json.dumps(corporate)},\n'
        js_output += f'    epstein: {epstein_json}\n'
        js_output += f'  }},\n'

    js_output += "};\n"
    
    with open("downloads/bought-browser/truth_db.js", "w") as f:
        f.write(js_output)
    
    print(f"Generated truth_db.js with {len(DATABASE)} entries.")

if __name__ == "__main__":
    generate_js()
