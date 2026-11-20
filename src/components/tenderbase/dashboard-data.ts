// Illustrative sample data for the dashboard redesign. Not live procurement data.
export type Match = 'ex' | 'gd' | 'po';
export type StepKey = 'discover' | 'qualify' | 'organise' | 'pipeline' | 'alerts';
export type PanelKey = 'matches' | 'closing' | 'intel' | 'pipeline' | 'tasks';

export const matchLabel: Record<Match, string> = { ex: 'Excellent', gd: 'Good', po: 'Potential' };

export const tenders = [
  { id: 1, m: 'ex' as Match, title: 'Supply and Installation of Solar Panels – Cairngorms Park', buyer: 'Cairngorms National Park Authority', value: '£450k', due: '16 Dec', left: 26, urgent: false, type: 'Tender' },
  { id: 2, m: 'ex' as Match, title: 'Framework for the Provision of Electrical Works and Goods', buyer: 'Sizewell C Ltd', value: '4 years', due: '4 Dec', left: 14, urgent: true, type: 'Framework' },
  { id: 3, m: 'ex' as Match, title: 'WWP Works at Waunarlwydd Phase 2', buyer: 'City & County of Swansea', value: '£2.1m', due: '22 Dec', left: 32, urgent: false, type: 'Tender' },
  { id: 4, m: 'gd' as Match, title: 'Capacity Enhancement Works at Connolly Station', buyer: 'Iarnród Éireann', value: '£6.4m', due: '8 Jan', left: 49, urgent: false, type: 'Tender' },
  { id: 5, m: 'gd' as Match, title: 'SZC CWA – Pool Bunker Construction', buyer: 'Sizewell C Ltd', value: '£780k', due: '11 Dec', left: 21, urgent: false, type: 'Tender' },
  { id: 6, m: 'gd' as Match, title: 'Maintenance Services 2026', buyer: "YMCA St. Paul's Group", value: '£95k', due: '18 Dec', left: 28, urgent: false, type: 'DPS' },
  { id: 7, m: 'po' as Match, title: 'Extra Care Support Services', buyer: 'Local authority', value: '£1.5m', due: '15 Jan', left: 56, urgent: false, type: 'Tender' },
];

export const closing = [
  { day: 'FRI', d: 4, urgent: true, title: 'Electrical Works and Goods Framework', sub: '14 days left · decide bid / no-bid this week' },
  { day: 'FRI', d: 11, urgent: false, title: 'Pool Bunker Construction', sub: '21 days left · clarification window closes 1 Dec' },
  { day: 'WED', d: 16, urgent: false, title: 'Solar Panels – Cairngorms Park', sub: '26 days left · ideal time to start the bid' },
  { day: 'FRI', d: 18, urgent: false, title: 'Maintenance Services 2026 (DPS)', sub: '28 days left · prepare your application' },
];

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
  { title: 'Confirm bid / no-bid for Connolly Station', pri: 'Medium', due: 'Overdue' },
  { title: 'Review pricing schedule', pri: 'Low', due: 'Overdue' },
  { title: 'Upload insurance certificates', pri: 'Low', due: 'Tomorrow' },
];

export const setup = [
  { key: 'profile', label: 'Complete your business profile', done: true },
  { key: 'regions', label: 'Choose your regions', done: true },
  { key: 'alerts', label: 'Turn on email alerts', done: false },
  { key: 'team', label: 'Invite a teammate', done: false },
];


// Five-step journey: each step decides which panels are highlighted and where its button leads.
export const journey: Record<StepKey, { n: number; title: string; desc: string; cta: string; panels: PanelKey[]; to: PanelKey | 'search' | 'profile' }> = {
  discover: { n: 1, title: 'Discover opportunities', desc: 'Search by sector, region, buyer or CPV code, or simply describe the work.', cta: 'Search tenders', panels: ['matches'], to: 'search' },
  qualify: { n: 2, title: 'Qualify the right ones', desc: 'Check the buyer, past awards and likely rivals before you commit.', cta: 'Open intelligence', panels: ['intel', 'matches'], to: 'intel' },
  organise: { n: 3, title: 'Save and organise', desc: 'File tenders in folders and assign each one to a team member.', cta: 'View team tasks', panels: ['tasks'], to: 'tasks' },
  pipeline: { n: 4, title: 'Track your pipeline', desc: 'Move bids from Tracking to Preparing, Submitted and Awarded.', cta: 'Open pipeline', panels: ['pipeline', 'closing'], to: 'pipeline' },
  alerts: { n: 5, title: 'Stay informed', desc: 'Get alerts the moment a new match or early notice is published.', cta: 'Set up alerts', panels: ['matches'], to: 'profile' },
};
export const stepOrder: StepKey[] = ['discover', 'qualify', 'organise', 'pipeline', 'alerts'];

export const profile = { cpv: ['45000000 Construction work', '45310000 Electrical installation', '09331200 Solar panels'], keywords: ['M&E maintenance', 'solar PV', 'electrical framework'], regions: ['Scotland', 'Wales', 'South West'], buyers: 2 };

export const tips = [
  'Pair CPV codes with keywords: codes cast a wide net, keywords catch the exact wording buyers use.',
  'Watch early notices (PINs) 3 to 6 months ahead, so you can prepare before the tender opens.',
  'Assign every tender you pursue to one owner and set a reminder 7 days before the deadline.',
  'Check possible bidding competitors on each tender before you make a bid / no-bid call.',
];

export const guideSections = [
  { title: 'Getting started', pages: '1–7', items: ['Find your Tender Profile Settings', 'Choose CPV categories, keywords and locations', 'Follow buyers and save your profile', 'See your matching tenders'] },
  { title: 'Review a tender', pages: '8–14', items: ['Open a tender and read the key facts', 'Get the tender documents', 'Know the buyer and collaborate'] },
  { title: 'Manage your tenders', pages: '15–19', items: ['Save to folders and assign to teammates', 'Create tasks and set reminders', 'Follow everything in My Tasks'] },
];
