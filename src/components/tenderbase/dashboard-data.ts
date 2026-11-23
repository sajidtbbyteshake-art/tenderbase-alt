// Illustrative sample data for the dashboard redesign. Not live procurement data.
export type Match = 'ex' | 'gd' | 'po';
export type StepKey = 'discover' | 'qualify' | 'organise' | 'pipeline' | 'alerts';
export type PanelKey = 'features' | 'intel' | 'pipeline' | 'tasks';

export const intel = [
  { kind: 'Decision makers', title: 'New contact: Head of Estates at London Ambulance Service', sub: 'Verified procurement lead · estates and facilities', when: 'Today' },
  { kind: 'Suppliers', title: 'Competitor awarded: Coastal Electrical Ltd won a £1.2m framework', sub: 'City & County of Swansea · M&E maintenance', when: '2h ago' },
  { kind: 'PINs', title: 'A buyer you follow published a Prior Information Notice', sub: 'London Ambulance Service NHS Trust · Estates works, Q1 2027', when: '5h ago' },
  { kind: 'Buyers', title: 'Spend signal: Cairngorms National Park Authority renewables', sub: '3 related notices in the last 90 days', when: 'Yesterday' },
  { kind: 'Suppliers', title: 'Rival activity: Apex Facilities bid on 4 notices in your regions', sub: 'Facilities management · South West', when: '2 days ago' },
];

export const pipeline = [
  { stage: 'Tracking', n: 4 }, { stage: 'Preparing', n: 3 }, { stage: 'Submitted', n: 1 }, { stage: 'Awaiting result', n: 1 },
];

export const tasks = [
  { title: 'Confirm bid / no-bid decision', tender: 'Connolly Station Refurbishment · Iarnród Éireann', pri: 'High', due: 'Overdue', cat: 'Bid prep' },
  { title: 'Review pricing schedule', tender: 'Electrical Works Framework · Hampshire County Council', pri: 'Medium', due: 'Overdue', cat: 'Bid prep' },
  { title: 'Upload insurance certificates', tender: 'Pool Bunker Construction · Leeds City Council', pri: 'Low', due: 'Tomorrow', cat: 'Compliance' },
  { title: 'Draft method statement for Q4', tender: 'Electrical Works Framework · Hampshire County Council', pri: 'High', due: 'In 3 days', cat: 'Bid prep' },
  { title: 'Request case studies from operations', tender: 'Solar PV Installation · Cairngorms NPA', pri: 'Medium', due: 'In 5 days', cat: 'Compliance' },
  { title: 'Book clarification call with buyer', tender: 'Pool Bunker Construction · Leeds City Council', pri: 'Low', due: 'Next week', cat: 'Buyer contact' },
];

export const setup = [
  { key: 'profile', label: 'Complete your business profile', done: true },
  { key: 'regions', label: 'Choose your regions', done: true },
  { key: 'alerts', label: 'Turn on email alerts', done: false },
  { key: 'team', label: 'Invite a teammate', done: false },
];


// Journey steps (pipeline kept in data but not shown): each step decides which panels are highlighted and where its button leads.
export const journey: Record<StepKey, { n: number; title: string; desc: string; cta: string; panels: PanelKey[]; to: PanelKey | 'search' | 'profile' | 'matches' }> = {
  discover: { n: 1, title: 'Discover opportunities', desc: 'Search by sector, region, buyer or CPV code, or simply describe the work.', cta: 'Search tenders', panels: ['features'], to: 'search' },
  qualify: { n: 2, title: 'Review matching tenders', desc: 'See the notices scored against your CPV codes, keywords and regions.', cta: 'View my matches', panels: ['features'], to: 'matches' },
  organise: { n: 3, title: 'Save and organise', desc: 'File tenders in folders and assign each one to a team member.', cta: 'View tasks', panels: ['tasks'], to: 'tasks' },
  pipeline: { n: 4, title: 'Track your pipeline', desc: 'Move bids from Tracking to Preparing, Submitted and Awarded.', cta: 'Open pipeline', panels: ['pipeline'], to: 'pipeline' },
  alerts: { n: 5, title: 'Stay informed', desc: 'Get alerts the moment a new match or early notice is published.', cta: 'Set up alerts', panels: ['features'], to: 'profile' },
};
export const stepOrder: StepKey[] = ['discover', 'qualify', 'organise', 'alerts'];

export const profile = { cpv: ['45000000 Construction work', '45310000 Electrical installation', '09331200 Solar panels'], keywords: ['M&E maintenance', 'solar PV', 'electrical framework'], regions: ['Scotland', 'Wales', 'South West'], buyers: 2 };

export const tips = [
  { tag: 'Profile setup', title: 'Choose the right CPV codes', text: 'Pick the CPV codes buyers use for your work. They decide which notices reach your matches.' },
  { tag: 'Profile setup', title: 'Add precise keywords', text: 'Add the words buyers write in their specifications, such as "solar PV" or "M&E maintenance", to catch what CPV codes miss.' },
  { tag: 'Saved searches', title: 'Save your searches', text: 'Once a search returns the right tenders, save it so you can rerun it in one click.' },
  { tag: 'Alerts', title: 'Set alerts on saved searches', text: 'Turn on an alert for each saved search and hear about new notices the day they are published.' },
  { tag: 'Early notices', title: 'Watch PINs early', text: 'Early notices appear 3 to 6 months ahead, giving you time to prepare before the tender opens.' },
  { tag: 'Bid workflow', title: 'Give every bid an owner', text: 'Assign one owner per tender and make the bid / no-bid call at least 14 days before the deadline.' },
];

export const features = [
  { key: 'search', title: 'Advanced search', desc: 'Filter by CPV code, value, region, notice type and stage.', href: '/search-tenders', tone: 'teal' },
  { key: 'buyer', title: 'Buyer intelligence', desc: 'See spend history, renewal dates and buying patterns.', href: '/buyer/tracker', tone: 'blue' },
  { key: 'supplier', title: 'Competitor tracker', desc: 'Find incumbents, rival wins and awarded contracts.', href: '/supplier/tracker', tone: 'amber' },
  { key: 'people', title: 'Decision makers', desc: 'Reach the procurement and commercial leads behind each buyer.', href: '/services/market-insights/decision-makers-service', tone: 'green' },
  { key: 'alerts', title: 'Saved searches & alerts', desc: 'Save a search once and get alerted on every new match.', href: '/services/tender-management/saved-search-tenders-alert', tone: 'red' },
  { key: 'pipeline', title: 'Pipeline & scoring', desc: 'Score each tender and track bids from tracking to award.', href: '/services/tender-management/track-pin-pipeline', tone: 'teal' },
];

export const guideSections = [
  { title: 'Getting started', pages: '1–7', items: ['Find your Tender Profile Settings', 'Choose CPV categories, keywords and locations', 'Follow buyers and save your profile', 'See your matching tenders'] },
  { title: 'Review a tender', pages: '8–14', items: ['Open a tender and read the key facts', 'Get the tender documents', 'Know the buyer and collaborate'] },
  { title: 'Manage your tenders', pages: '15–19', items: ['Save to folders and assign to teammates', 'Create tasks and set reminders', 'Follow everything in My Tasks'] },
];
