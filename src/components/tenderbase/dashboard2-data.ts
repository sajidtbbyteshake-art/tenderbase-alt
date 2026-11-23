// Illustrative sample data for Dashboard 2. Not live procurement data.
export type Stage = 'new' | 'ready' | 'active';

export const stages: { key: Stage; label: string }[] = [
  { key: 'new', label: 'New user' },
  { key: 'ready', label: 'Profile set up' },
  { key: 'active', label: 'Active bidder' },
];

// The single most useful action for each stage.
export const focus: Record<Stage, { eyebrow: string; title: string; text: string; cta: string; href: string; secondary: string }> = {
  new: { eyebrow: 'Start here · 2 minutes', title: 'Set up your tender profile', text: 'Add your CPV codes, keywords and regions. Tenderbase uses them to score every new notice against your business.', cta: 'Set up profile', href: '#profile', secondary: 'Watch how it works' },
  ready: { eyebrow: 'Your profile is ready', title: 'Review your 14 new matches', text: 'We found 14 tenders that fit your CPV codes and regions this week. Shortlist the ones worth a bid decision.', cta: 'Review matches', href: '/search-tenders', secondary: 'Fine-tune profile' },
  active: { eyebrow: 'Needs your attention', title: '2 tasks are overdue', text: 'The bid / no-bid decision for Connolly Station Refurbishment is overdue. Settle it to keep your bid on track.', cta: 'Open tasks', href: '#tasks', secondary: 'View deadlines' },
};

// Three-layer guided path. `done` lists the stages at which each step counts as complete.
export const path: { phase: string; tone: string; steps: { title: string; done: Stage[] }[] }[] = [
  { phase: 'Get started', tone: 'teal', steps: [
    { title: 'Set CPV codes & keywords', done: ['ready', 'active'] },
    { title: 'Choose regions & follow buyers', done: ['ready', 'active'] },
  ] },
  { phase: 'Explore Tenderbase', tone: 'blue', steps: [
    { title: 'Review matching tenders', done: ['active'] },
    { title: 'Save a search & set an alert', done: ['active'] },
  ] },
  { phase: 'Put it into practice', tone: 'violet', steps: [
    { title: 'Shortlist a tender', done: ['active'] },
    { title: 'Assign a task to your team', done: [] },
  ] },
];

export const stats: Record<Stage, { label: string; value: string; note: string; locked?: boolean }[]> = {
  new: [
    { label: 'Shortlisted tenders', value: '0', note: 'Star a tender to add it' },
    { label: 'New matches this week', value: '—', note: 'Set up profile to unlock', locked: true },
    { label: 'Early pipeline (PINs)', value: '—', note: 'Set up profile to unlock', locked: true },
    { label: 'Overdue tasks', value: '0', note: 'Nothing due yet' },
  ],
  ready: [
    { label: 'Shortlisted tenders', value: '0', note: 'Star a match to add it' },
    { label: 'New matches this week', value: '14', note: '+6 vs last week' },
    { label: 'Early pipeline (PINs)', value: '5', note: 'Opening in 3–6 months' },
    { label: 'Overdue tasks', value: '0', note: 'Nothing due yet' },
  ],
  active: [
    { label: 'Shortlisted tenders', value: '9', note: '3 closing within 30 days' },
    { label: 'New matches this week', value: '14', note: '+6 vs last week' },
    { label: 'Early pipeline (PINs)', value: '5', note: 'Opening in 3–6 months' },
    { label: 'Overdue tasks', value: '2', note: 'Bid decisions pending' },
  ],
};

export const tasks = [
  { title: 'Confirm bid / no-bid decision', tender: 'Connolly Station Refurbishment', pri: 'High', due: 'Overdue', cat: 'Bid prep' },
  { title: 'Review pricing schedule', tender: 'Electrical Works Framework', pri: 'Medium', due: 'Overdue', cat: 'Bid prep' },
  { title: 'Upload insurance certificates', tender: 'Pool Bunker Construction', pri: 'Low', due: 'Tomorrow', cat: 'Compliance' },
  { title: 'Draft method statement', tender: 'Electrical Works Framework', pri: 'High', due: 'In 3 days', cat: 'Bid prep' },
  { title: 'Book clarification call with buyer', tender: 'Pool Bunker Construction', pri: 'Low', due: 'Next week', cat: 'Buyer contact' },
];

export const shortcuts = [
  { title: 'Advanced search', href: '/search-tenders', group: 'Find' },
  { title: 'Saved searches & alerts', href: '/services/tender-management/saved-search-tenders-alert', group: 'Find' },
  { title: 'Buyer intelligence', href: '/buyer/tracker', group: 'Understand' },
  { title: 'Competitor tracker', href: '/supplier/tracker', group: 'Understand' },
  { title: 'PIN & pipeline tracking', href: '/services/tender-management/track-pin-pipeline', group: 'Manage' },
  { title: 'Bid writing support', href: '/services/bid-services', group: 'Win' },
];

export const tips: Record<Stage, string[]> = {
  new: ['Pick the CPV codes buyers use for your work — they decide which notices reach your matches.', 'Add the words buyers write in specifications, like "solar PV", to catch what CPV codes miss.'],
  ready: ['Once a search returns the right tenders, save it and turn on an alert for it.', 'Watch PINs: early notices appear 3–6 months before the tender opens.'],
  active: ['Give every bid one owner and make the bid / no-bid call at least 14 days before the deadline.', 'Request case studies early — they are the most common late item in bids.'],
};
