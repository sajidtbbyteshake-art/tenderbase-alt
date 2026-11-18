/* Copy from the supplied Platform Tools documents. Filter counts mirror the staging site; result cards are illustrative examples. */
export type ToolKind = 'tenders' | 'buyers' | 'suppliers';
export type Item = { title: string; copy: string };
export type Section = { id: string; label: string; title: string; copy: string; items: Item[] };
export type Counts = { regions: [string, number][]; sectors: [string, number][]; values: [string, number][] };

const regionNames = ['Channel Islands', 'East Midlands', 'East of England', 'England', 'Ireland', 'Isle of Man', 'London', 'North East', 'North West', 'Northern Ireland', 'Scotland', 'South East', 'South West', 'Wales', 'West Midlands', 'Yorkshire and The Humber'];
const sectorNames = ['Agricultural Machinery', 'Agricultural Services', 'Agriculture & Food', 'Chemical Industry', 'Construction', 'Construction Materials', 'Education Services', 'Electricity', 'Energy & Utilities', 'Environmental Services', 'Financial Services', 'Food Processing', 'Furniture', 'Healthcare Services', 'IT & Software', 'Industrial Machinery', 'Leather & Footwear', 'Mining & Quarrying', 'Office Equipment', 'Oil & Gas', 'Pharmaceutical & Medical', 'Printing & Publishing', 'Public Administration Support', 'Research & Development', 'Security Services', 'Telecommunications', 'Textiles & Apparel', 'Transport Services'];
export const valueBands = ['Under £50k', '£50k - £100k', '£100k - £1M', '£1M - £100M', '£100M - £100B', 'Over £100B'];
const zip = <T,>(names: string[], n: number[]): [string, number][] => names.map((k, i) => [k, n[i] ?? 0]);

export const counts: Record<ToolKind, Counts> = {
  tenders: {
    regions: zip(regionNames, [193253, 350537, 352912, 232841, 46292, 177708, 373582, 344686, 355540, 286458, 331307, 368768, 359943, 571011, 365940, 363505]),
    sectors: zip(sectorNames, [2171, 12013, 5345, 4290, 128367, 35505, 21277, 18907, 3425, 29627, 9972, 7489, 21312, 77319, 23683, 23893, 1616, 2488, 15986, 10384, 31877, 5771, 17932, 25523, 84702, 8044, 5066, 5471]),
    values: zip(valueBands, [118883, 54921, 162790, 117547, 13355, 518]),
  },
  buyers: {
    regions: zip(regionNames, [5807, 7312, 7552, 5826, 4628, 5361, 7883, 7204, 7512, 6944, 7549, 7795, 7635, 12123, 7471, 7367]),
    sectors: zip(sectorNames, [551, 2044, 994, 865, 7406, 3210, 2192, 2514, 892, 2734, 1665, 1821, 2572, 2617, 2738, 2660, 438, 581, 2249, 1946, 1784, 1307, 1785, 1941, 4663, 1565, 976, 791]),
    values: zip(valueBands, [4096, 3977, 8608, 6509, 1564, 308]),
  },
  suppliers: {
    regions: zip(regionNames, [63357, 108593, 107348, 73693, 7138, 57699, 110654, 107442, 108691, 90437, 100043, 110224, 110340, 152906, 109124, 111892]),
    sectors: zip(sectorNames, [998, 4767, 2941, 2910, 32710, 14872, 11590, 9156, 1394, 10586, 4197, 2628, 11017, 25961, 8020, 10530, 920, 1497, 5142, 4056, 11462, 2897, 7259, 8276, 29539, 2520, 2468, 3034]),
    values: zip(valueBands, [38871, 23541, 53545, 52042, 16359, 452]),
  },
};

export type Result = { title: string; org: string; region: string; sector: string; value: string; band: number; sme: boolean; date: string; type?: 'Tender' | 'Framework' | 'DPS'; stage?: string; count?: number; cpvs?: [string, number][]; areas?: string[] };

export const results: Record<ToolKind, Result[]> = {
  tenders: [
    { title: 'Planned Maintenance and Minor Works Framework', org: 'Leeds City Council', region: 'Yorkshire and The Humber', sector: 'Construction', value: '£4.2m', band: 3, sme: true, date: 'Closes 12 Jan 2027', type: 'Framework', stage: 'Open' },
    { title: 'Digital Case Management System Replacement', org: 'Hampshire and Isle of Wight Constabulary', region: 'South East', sector: 'IT & Software', value: '£850k', band: 2, sme: false, date: 'Closes 3 Dec 2026', type: 'Tender', stage: 'Open' },
    { title: 'Community Homecare Services', org: 'London Borough of Hounslow', region: 'London', sector: 'Healthcare Services', value: '£2.6m', band: 3, sme: true, date: 'Closes 18 Dec 2026', type: 'Tender', stage: 'Open' },
    { title: 'Manned Guarding and Key Holding', org: 'Cardiff Council', region: 'Wales', sector: 'Security Services', value: '£420k', band: 2, sme: true, date: 'Closes 9 Dec 2026', type: 'Tender', stage: 'Open' },
    { title: 'Grounds Maintenance Services', org: 'Glasgow City Council', region: 'Scotland', sector: 'Environmental Services', value: '£45k', band: 0, sme: true, date: 'Closes 28 Nov 2026', type: 'Tender', stage: 'Open' },
    { title: 'Minor Building Works DPS', org: 'Kent County Council', region: 'South East', sector: 'Construction', value: '£12m', band: 3, sme: true, date: 'Open to applications', type: 'DPS', stage: 'Open' },
  ],
  buyers: [
    { title: 'Body-worn video replacement', org: 'Hampshire and Isle of Wight Constabulary', region: 'South East', sector: 'Security Services', value: '£18.4m', band: 3, sme: false, date: '6 Nov 2026', count: 142, cpvs: [['35000000 Security equipment', 38], ['72000000 IT services', 27], ['79710000 Security services', 18]] },
    { title: 'Housing repairs and voids', org: 'Leeds City Council', region: 'Yorkshire and The Humber', sector: 'Construction', value: '£96.1m', band: 3, sme: true, date: '11 Nov 2026', count: 611, cpvs: [['45000000 Construction work', 44], ['50000000 Repair and maintenance', 21], ['85000000 Health and social', 12]] },
    { title: 'Community homecare services', org: 'London Borough of Hounslow', region: 'London', sector: 'Healthcare Services', value: '£41.7m', band: 3, sme: true, date: '2 Nov 2026', count: 288, cpvs: [['85000000 Health and social', 46], ['45000000 Construction work', 19], ['90000000 Environmental services', 11]] },
    { title: 'School catering services', org: 'Cardiff Council', region: 'Wales', sector: 'Education Services', value: '£12.9m', band: 3, sme: true, date: '29 Oct 2026', count: 203, cpvs: [['55500000 Catering services', 31], ['80000000 Education services', 24], ['45000000 Construction work', 15]] },
  ],
  suppliers: [
    { title: 'Highways resurfacing lot 2', org: 'Northline Civils Ltd', region: 'North West', sector: 'Construction', value: '£14.2m', band: 3, sme: true, date: 'Awarded 4 Nov 2026', areas: ['North West', 'Yorkshire and The Humber'] },
    { title: 'Managed print services', org: 'Brightdesk Office Solutions', region: 'London', sector: 'Office Equipment', value: '£3.1m', band: 3, sme: true, date: 'Awarded 30 Oct 2026', areas: ['London', 'South East'] },
    { title: 'Domiciliary care framework', org: 'Caremark Partners', region: 'Wales', sector: 'Healthcare Services', value: '£22.8m', band: 3, sme: false, date: 'Awarded 21 Oct 2026', areas: ['Wales'] },
    { title: 'Static guarding services', org: 'Sentinel Guard Group', region: 'Scotland', sector: 'Security Services', value: '£6.4m', band: 3, sme: true, date: 'Awarded 16 Oct 2026', areas: ['Scotland', 'North East'] },
  ],
};

export type ToolPage = { path: string; crumb: string; metaTitle: string; metaDescription: string; h1: string; lead: string; searchLabel: string; placeholder: string; unit: string; sections: Section[]; cta: { title: string; copy: string } };

export const toolPages: Record<ToolKind, ToolPage> = {
  tenders: {
    path: '/search-tenders', crumb: 'Search Tenders', unit: 'tenders',
    metaTitle: 'Search Tender Notices by Region, Sector & Value | Tenderbase',
    metaDescription: 'Search open, awarded and expired tender notices across the UK and Ireland. Filter by region, sector, value and SME suitability. Try free for 14 days.',
    h1: 'Search Public Sector Tenders and Contracts',
    lead: "Tenders appear across many portals, and a notice you miss is a contract you can't bid for. Tenderbase lets you search public sector tenders across the UK and Ireland, depending on your plan. Notices come from official portals, and you can filter them by region, sector and value.",
    searchLabel: 'AI Powered Search', placeholder: 'Describe the work, e.g. school roofing repairs in Leeds',
    sections: [
      { id: 'filters', label: 'Filters', title: 'Filter Tenders by Region, Sector, Contract Value and SME Suitability', copy: 'Narrow the results to the tenders you could genuinely deliver. Prefer to skip the boxes? Describe the work in plain English with AI tender search, and it sets the filters for you.', items: [
        { title: 'Sixteen Regions, From the Channel Islands to Ireland', copy: 'Sixteen region filters run from London and the North West to the Channel Islands and Ireland. Your plan sets how many regions you can search, so pick the places you can actually deliver to.' },
        { title: 'Sector Filters for the Work You Deliver', copy: 'Sector filters group tenders by industry, from Construction and IT & Software to Healthcare Services and Security Services. Choose yours, and the unrelated notices drop away.' },
        { title: 'Six Contract Value Bands, From Under £50k Upwards', copy: 'Contract value filters sit in six bands, starting at under £50k and running upwards. Set a range you could realistically deliver, and every result stays worth opening.' },
        { title: 'Suitable for SME in One Tick', copy: 'Suitable for SME is a tick box for tenders marked suitable for small and medium-sized enterprises. Tick it, and you see only the opportunities flagged for smaller businesses.' },
      ] },
      { id: 'the-notice', label: 'The Open Notice', title: 'Everything a Tender Notice Tells You Before You Decide to Bid', copy: "Select View details on any result to open the full notice. Here's what each part tells you.", items: [
        { title: 'A Description of the Work', copy: 'The description sets out what the buyer wants delivered. Read it first, then judge whether the work matches what you do.' },
        { title: 'A Procurement Timeline You Can Plan Around', copy: 'The procurement timeline lays out the dates, including when the tender closes. Check it early, so you know how long you have to prepare.' },
        { title: 'Classification by Region and CPV Code', copy: "Classification shows where the work is based and what it covers. CPV codes, the standard categories for what's being bought, tell you quickly whether it's your kind of work." },
        { title: 'Tender Lots, Part by Part', copy: "Lots split a larger contract into parts. When a tender has them, you'll see each one listed, so you can tell which part fits your business." },
        { title: 'Tender Attachments in One Place', copy: "Attachments are the files published alongside the notice. You'll find them listed with the tender details, ready to open when you need them." },
        { title: 'Buyer Intelligence on the Same Page', copy: "Each notice carries a Buyer Intelligence section, so you can see who's buying before you read on. To look up any buyer on its own, open the Buyer Tracker." },
      ] },
      { id: 'next-steps', label: 'Next Steps', title: 'Request Documents or Bid Help Straight From the Tender', copy: 'Found a tender worth pursuing? Request its documents or ask for bid help from the notice itself.', items: [
        { title: "Request the Buyer's Tender Documents", copy: "Ask for available documents such as the invitation to tender (ITT), and we'll gather them for you. It's an add-on, priced at £10 a month for a bundle of five requests." },
        { title: 'Decide Whether to Bid', copy: 'Not sure a tender is worth the effort? A bid/no-bid review weighs up fit, requirements, capacity and risk. You then get a go or no-go recommendation, with the reasons behind it.' },
        { title: 'Hand Over the Writing', copy: "If the hours aren't there, hand the writing over. Bid writing services take your response from first plan to final draft, and you submit it yourself." },
        { title: 'Get Your Own Draft Edited', copy: 'Already have your own draft? Bid editing and polishing reviews it against the tender and flags gaps. You then get edits and detailed feedback to act on before you submit.' },
      ] },
    ],
    cta: { title: 'Search Every Open, Awarded and Expired Tender in Your Regions', copy: 'Your 14-day free trial starts today, with no payment needed. Search by region, sector and value, then request documents or bid help the moment a tender looks right.' },
  },
  buyers: {
    path: '/buyer/tracker', crumb: 'Search Buyers', unit: 'buyers',
    metaTitle: 'Find UK Public Buyers & Contracting Authorities | Tenderbase',
    metaDescription: "Search UK and Ireland public sector buyers by region, sector and value. See each buyer's last tender and CPV codes. Try free for 14 days.",
    h1: 'Find Public Sector Buyers and Contracting Authorities',
    lead: "A tender shows what's being bought, but not who buys it regularly or who they award to. Tenderbase's buyer search covers public sector buyers across the UK and Ireland, depending on your plan. Each card shows a buyer's last published tender and the CPV codes it works under.",
    searchLabel: 'Find UK Public Buyers', placeholder: 'Enter your keyword to search for buyers',
    sections: [
      { id: 'buyer-profile', label: 'Buyer Profile', title: "Read a Buyer's Tenders, Suppliers and Focus Areas on One Profile", copy: 'Each buyer profile is organised into four tabs. Together, they show what the buyer buys and who it buys from.', items: [
        { title: 'Tenders the Buyer Has Published', copy: 'The Tenders tab lists the tenders this buyer has published. Scan it to see how often they buy and what kind of work comes up.' },
        { title: 'Suppliers the Buyer Has Worked With', copy: "The Supplier Worked With tab lists the businesses a buyer has already worked with. That shows you who you'd be up against, and who to study before you bid." },
        { title: 'CPV Codes the Buyer Works Under', copy: "CPV codes are the standard categories for what's being bought. The CPV Code Worked On tab shows which ones a buyer uses, and where you might fit." },
        { title: 'Decision Makers, Unlocked on Sign-Up', copy: "The Decision Makers tab lists who makes the buying decisions at the buyer. Full details open up when you sign up, and decision maker details explains what you'll find." },
      ] },
      { id: 'buyer-card', label: 'Buyer Card', title: "Read a Buyer's Focus From Its Card Alone", copy: "You don't need to open every profile to judge a buyer. The card already answers the first few questions.", items: [
        { title: 'How Recently the Buyer Last Published', copy: "Every card names the buyer's last published tender and its date. A recent date tells you the buyer is still buying, so it's worth a closer look." },
        { title: 'Where the Buyer Is Based', copy: 'A location shows where the buyer is based. Check it against the regions you cover, so you only follow buyers you could serve.' },
        { title: 'Tender Value and Count Side by Side', copy: 'A total tender value and a tender count show how big the account is. That helps you tell a one-off buyer from a regular one.' },
        { title: 'CPV Codes, Each With a Percentage Share', copy: 'Each card lists the CPV codes the buyer works under, with a percentage share for each. Not sure which codes match your work? Browse by service to find yours.' },
      ] },
      { id: 'next-steps', label: 'Next Steps', title: 'Take Buyer Research Into Your Bid Decisions', copy: 'Finding the buyer is the first step. These two take the research further.', items: [
        { title: 'Go Deeper With Complete Buyer Intel', copy: 'The tracker helps you find a buyer, and complete buyer intel helps you study one. Look at what it buys and who it uses before you commit to a bid.' },
        { title: "Follow a Buyer's Suppliers Into the Supplier Tracker", copy: 'A buyer\'s profile shows who it has worked with. To see what else those suppliers have been awarded, search them in the supplier tracker.' },
      ] },
    ],
    cta: { title: 'Unlock the Details of Every Buyer in Your Regions', copy: 'Your 14-day free trial starts today, with no payment needed. Search buyers by region, sector and value, then open the profiles behind the tenders you want.' },
  },
  suppliers: {
    path: '/supplier/tracker', crumb: 'Search Suppliers', unit: 'suppliers',
    metaTitle: 'Find UK Public Suppliers & Track Competitors | Tenderbase',
    metaDescription: "Search UK and Ireland public sector suppliers by region, sector and value. See who's been awarded contracts and track competitors. Try free for 14 days.",
    h1: 'Find Public Sector Suppliers and Track Your Competitors',
    lead: "Every tender has rivals, but you rarely see who they are until the contract has been awarded. Tenderbase's supplier search covers businesses awarded public sector contracts across the UK and Ireland, depending on your plan. Each card shows a supplier's last awarded tender, its location and its total awarded value.",
    searchLabel: 'Find UK Public Suppliers', placeholder: 'Enter your keyword to search for suppliers',
    sections: [
      { id: 'supplier-card', label: 'Supplier Card', title: 'Size Up a Supplier From Its Card Alone', copy: "Each card is a quick read on a rival. Here's what its parts tell you.", items: [
        { title: 'The Last Contract a Supplier Was Awarded', copy: "Every card names the supplier's last awarded tender and the date it was awarded. Sign up to unlock the tender's details and see what they won most recently." },
        { title: 'Where the Supplier Is Active', copy: 'A location shows where the supplier is active, and some cards list several areas. Use it to spot rivals in the regions you bid in.' },
        { title: 'Total Awarded Value as a Measure of Scale', copy: "The total awarded value adds up what the supplier has been awarded in published contracts. Set it against the contracts you usually bid for, and you'll see who works at your scale." },
        { title: 'Share a Supplier With a Colleague', copy: "Each card has a share button for passing a supplier on. Send one to a colleague, so you're both looking at the same rival." },
      ] },
      { id: 'plan-coverage', label: 'Plan Coverage', title: 'Track Competitors Across the Regions Your Plan Covers', copy: "Possible competitors and competitor alerts follow the regions on your plan. Here's how each plan covers them.", items: [
        { title: 'Local: Competitors in Up to Three Regions', copy: 'Local covers up to three regions, with unlimited possible competitors to find and regional tracking and alerts. It costs £25 a month.' },
        { title: 'Regional Plus: Competitors in Up to Five Regions', copy: 'Regional Plus stretches that to five regions you choose, with the same regional tracking and alerts. It costs £33 a month.' },
        { title: 'UK Wide: Unlimited Tracking Across the UK', copy: 'UK Wide removes the regional limit, so you can track competitors anywhere in the UK, with unlimited alerts. It costs £42 a month.' },
        { title: 'UK + Ireland: Unlimited Tracking in Both', copy: 'UK + Ireland extends that tracking to Irish suppliers too, with the same unlimited alerts. It costs £55 a month.' },
      ] },
      { id: 'next-steps', label: 'Next Steps', title: 'Take Competitor Research Further', copy: "A rival's name is only the start. These two show you the rest of the picture.", items: [
        { title: 'Add the Full Award Record With Complete Supplier Intel', copy: "Found a rival worth watching? Complete Supplier Intel adds their full award history and the buyers they sell to. That's the detail to have before you set your price." },
        { title: 'See the Buyers Behind the Awards', copy: 'Every award has a buyer behind it. Search those buyers in the buyer tracker to see what else they publish.' },
      ] },
    ],
    cta: { title: 'Put Names to the Rivals Behind Every Award', copy: 'Your 14-day free trial starts today, with no payment needed. Unlock the details behind each award, then track the competitors who matter to your bids.' },
  },
};

/* Inline links: anchor text -> destination */
export const toolLinks: Record<string, string> = {
  'AI tender search': '/services/tender-management/advanced-tender-search',
  'Buyer Tracker': '/buyer/tracker',
  'buyer tracker': '/buyer/tracker',
  'supplier tracker': '/supplier/tracker',
  'bid/no-bid review': '/services/bid-services/bid-no-bid-decision',
  'Bid writing services': '/services/bid-services/end-to-end-bid-writing',
  'Bid editing and polishing': '/services/bid-services/bid-editing-polishing',
  'decision maker details': '/services/market-insights/decision-makers-service',
  'complete buyer intel': '/services/market-insights/complete-buyer-intel',
  'Complete Supplier Intel': '/services/market-insights/complete-supplier-intel',
  'Browse by service': 'https://tenderbase.co.uk/search-by-service',
};

export const planPrices = { Local: 25, 'Regional Plus': 33, 'UK Wide': 42, 'UK + Ireland': 55 } as const;
