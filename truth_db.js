const TRUTH_DB = {
  "joe_biden": {
    names: ["joe biden", "biden", "president biden"],
    corporate: [{"name": "Securities & Investment", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Lawyers/Law Firms", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Real Estate", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "kamala_harris": {
    names: ["kamala harris", "harris"],
    corporate: [{"name": "Lawyers/Law Firms", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "TV/Movies/Music", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Securities & Investment", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "donald_trump": {
    names: ["donald trump", "trump", "president trump"],
    corporate: [{"name": "Real Estate", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Casinos", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Small Individual Donors", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: {"type": "social", "icon": "\ud83d\udcf8", "count": "Many", "summary": "Social circle & flight (1997)", "evidence": [{"label": "Flight Log", "val": "Palm Beach to NY (1997)", "link": "https://www.documentcloud.org/documents/21066248-epstein-flight-logs-released-in-usa-vs-maxwell"}, {"label": "Black Book", "val": "14 Phone Numbers", "link": "https://epsteinsblackbook.com/names/donald-trump"}]}
  },
  "jd_vance": {
    names: ["j.d. vance", "vance"],
    corporate: [{"name": "Peter Thiel / Tech", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Oil & Gas", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Securities & Investment", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "mitch_mcconnell": {
    names: ["mitch mcconnell", "mcconnell", "senator mcconnell"],
    corporate: [{"name": "Blackstone", "logo": "blackstone.png", "amount": "Top Donor"}, {"name": "Citigroup", "logo": "citigroup.png", "amount": "Top Donor"}, {"name": "Peabody Energy", "logo": "peabody_energy.png", "amount": "Top Donor"}],
    epstein: null
  },
  "chuck_schumer": {
    names: ["chuck schumer", "schumer", "senator schumer"],
    corporate: [{"name": "Goldman Sachs", "logo": "goldman_sachs.png", "amount": "Top Donor"}, {"name": "BlackRock", "logo": "blackrock.png", "amount": "Top Donor"}, {"name": "Lockheed Martin", "logo": "lockheed_martin.png", "amount": "Top Donor"}],
    epstein: {"type": "donor", "icon": "\ud83d\udcb0", "count": "$$$", "summary": "Received Donations", "evidence": [{"label": "Donation", "val": "Epstein donated to Schumer", "link": "https://www.opensecrets.org"}]}
  },
  "ted_cruz": {
    names: ["ted cruz", "cruz", "senator cruz"],
    corporate: [{"name": "Oil & Gas", "logo": "valero.png", "amount": "Top Donor"}, {"name": "Club for Growth", "logo": "club_for_growth.png", "amount": "Top Donor"}, {"name": "Koch Industries", "logo": "koch_industries.png", "amount": "Top Donor"}],
    epstein: null
  },
  "bernie_sanders": {
    names: ["bernie sanders", "sanders"],
    corporate: [{"name": "Education", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Unions", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Retired", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "lindsey_graham": {
    names: ["lindsey graham", "graham"],
    corporate: [{"name": "Defense Aerospace", "logo": "lockheed_martin.png", "amount": "Top Donor"}, {"name": "Funds", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Lawyers", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "mitt_romney": {
    names: ["mitt romney", "romney"],
    corporate: [{"name": "Securities/Investment", "logo": "blackstone.png", "amount": "Top Donor"}, {"name": "Bain Capital", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Real Estate", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "elizabeth_warren": {
    names: ["elizabeth warren", "warren"],
    corporate: [{"name": "Education", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Lawyers", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Emily's List", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "nancy_pelosi": {
    names: ["nancy pelosi", "pelosi"],
    corporate: [{"name": "Nvidia", "logo": "nvidia.png", "amount": "Top Donor"}, {"name": "Alphabet", "logo": "alphabet.png", "amount": "Top Donor"}, {"name": "Visa", "logo": "visa.png", "amount": "Top Donor"}],
    epstein: null
  },
  "kevin_mccarthy": {
    names: ["kevin mccarthy", "mccarthy"],
    corporate: [{"name": "Oil & Gas", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Insurance", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Real Estate", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "alexandria_ocasio-cortez": {
    names: ["alexandria ocasio-cortez", "ocasio-cortez"],
    corporate: [{"name": "Small Donors", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Education", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Internet", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "marjorie_taylor_greene": {
    names: ["marjorie taylor greene", "greene"],
    corporate: [{"name": "Retired", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Republican/Conservative", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Construction", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "matt_gaetz": {
    names: ["matt gaetz", "gaetz"],
    corporate: [{"name": "Real Estate", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Auto Dealers", "logo": "generic_money.png", "amount": "Top Donor"}, {"name": "Health", "logo": "generic_money.png", "amount": "Top Donor"}],
    epstein: null
  },
  "bill_clinton": {
    names: ["bill clinton", "clinton", "president clinton"],
    corporate: [],
    epstein: {"type": "flight", "icon": "\u2708\ufe0f", "count": "26+", "summary": "Frequent flyer on 'Lolita Express'", "evidence": [{"label": "Flight Logs", "val": "26 Trips (2001-2003)", "link": "https://www.documentcloud.org/documents/21066248-epstein-flight-logs-released-in-usa-vs-maxwell"}, {"label": "Quote", "val": "\"Known Jeff for 15 years\"", "link": "https://nymag.com/nymetro/news/people/n_7912/"}]}
  },
  "prince_andrew": {
    names: ["prince andrew", "andrew"],
    corporate: [],
    epstein: {"type": "court", "icon": "\u2696\ufe0f", "count": "Defendant", "summary": "Settled Giuffre Case", "evidence": [{"label": "Lawsuit", "val": "Giuffre v. Prince Andrew", "link": "https://www.courtlistener.com/docket/6082210/giuffre-v-prince-andrew/"}, {"label": "Photo", "val": "Inside Maxwell's Home", "link": "https://www.bbc.com/news/uk-58435132"}]}
  },
  "bill_gates": {
    names: ["bill gates", "gates"],
    corporate: [{"name": "Microsoft", "logo": "microsoft.png", "amount": "Top Donor"}],
    epstein: {"type": "meeting", "icon": "\ud83e\udd1d", "count": "Multiple", "summary": "Post-Conviction Meetings", "evidence": [{"label": "NYT Report", "val": "Meetings in 2011, 2013", "link": "https://www.nytimes.com/2019/10/12/business/jeffrey-epstein-bill-gates.html"}, {"label": "Flight", "val": "Teterboro to Palm Beach", "link": "https://www.dailymail.co.uk/news/article-7350469/Bill-Gates-flew-Jeffrey-Epsteins-Lolita-Express-2013-years-pedophile-jailed.html"}]}
  },
  "ehud_barak": {
    names: ["ehud barak", "barak"],
    corporate: [],
    epstein: {"type": "visitor", "icon": "\ud83c\udfe0", "count": "Frequent", "summary": "Visited Epstein's NY Mansion", "evidence": [{"label": "Photos", "val": "Entering Mansion (2016)", "link": "https://www.dailymail.co.uk/news/article-7250009/Ehud-Barak-hiding-face-entering-Jeffrey-Epsteins-mansion.html"}]}
  },
  "alan_dershowitz": {
    names: ["alan dershowitz", "dershowitz"],
    corporate: [],
    epstein: {"type": "lawyer", "icon": "\ud83d\udcdc", "count": "Defense", "summary": "Epstein's Lawyer & Accused", "evidence": [{"label": "Court", "val": "Negotiated Non-Prosecution", "link": "https://www.miamiherald.com/news/local/crime/article219494960.html"}]}
  },
  "kevin_spacey": {
    names: ["kevin spacey", "spacey"],
    corporate: [],
    epstein: {"type": "flight", "icon": "\u2708\ufe0f", "count": "Trip", "summary": "Africa Trip (2002)", "evidence": [{"label": "Flight Log", "val": "Africa Tour w/ Clinton", "link": "https://gawker.com/flight-logs-put-clinton-spacey-together-on-epsteins-p-1681387321"}]}
  },
  "chris_tucker": {
    names: ["chris tucker", "tucker"],
    corporate: [],
    epstein: {"type": "flight", "icon": "\u2708\ufe0f", "count": "Trip", "summary": "Africa Trip (2002)", "evidence": [{"label": "Flight Log", "val": "Africa Tour w/ Clinton", "link": "https://gawker.com/flight-logs-put-clinton-spacey-together-on-epsteins-p-1681387321"}]}
  },
  "larry_summers": {
    names: ["larry summers", "summers"],
    corporate: [],
    epstein: {"type": "associate", "icon": "\ud83e\udd1d", "count": "Close", "summary": "Harvard Connection", "evidence": [{"label": "Funding", "val": "Epstein funded Harvard work", "link": "https://www.thecrimson.com/article/2003/6/5/summers-defends-funding-from-donor-university/"}]}
  },
  "woody_allen": {
    names: ["woody allen", "allen"],
    corporate: [],
    epstein: {"type": "social", "icon": "\ud83c\udf77", "count": "Dinner", "summary": "Dinner at Mansion (2010)", "evidence": [{"label": "Calendar", "val": "Scheduled Dinner", "link": "https://www.nytimes.com/2019/08/29/nyregion/jeffrey-epstein-social-contacts.html"}]}
  },
};
