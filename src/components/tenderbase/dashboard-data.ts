// Illustrative sample data for the dashboard redesign. Not live procurement data.
export type Match = 'ex' | 'gd' | 'po';
export type GoalKey = 'find' | 'deadline' | 'intel' | 'bids' | 'improve';
export type PanelKey = 'matches' | 'closing' | 'intel' | 'pipeline' | 'tasks';

export const matchLabel: Record<Match, string> = { ex: 'Excellent', gd: 'Good', po: 'Potential' };

export const tenders = [
  { id: 1, m: 'ex' as Match, title: 'Supply and Installation of Solar Panels – Cairngorms Park', buyer: 'Cairngorms National Park Authority', value: '£450k', due: 'Today', urgent: true, type: 'Tender' },
  { id: 2, m: 'ex' as Match, title: 'Framework for the Provision of Electrical Works and Goods', buyer: 'Sizewell C Ltd', value: '4 years', due: '27 Nov', urgent: false, type: 'Framework' },
  { id: 3, m: 'ex' as Match, title: 'WWP Works at Waunarlwydd Phase 2', buyer: 'City & County of Swansea', value: '£2.1m', due: 'Today', urgent: true, type: 'Tender' },
  { id: 4, m: 'gd' as Match, title: 'Capacity Enhancement Works at Connolly Station', buyer: 'Iarnród Éireann', value: '£6.4m', due: '4 Dec', urgent: false, type: 'Tender' },
  { id: 5, m: 'gd' as Match, title: 'SZC CWA – Pool Bunker Construction', buyer: 'Sizewell C Ltd', value: '£780k', due: '11 Dec', urgent: false, type: 'Tender' },
  { id: 6, m: 'gd' as Match, title: 'Maintenance Services 2026', buyer: "YMCA St. Paul's Group", value: '£95k', due: 'Today', urgent: true, type: 'DPS' },
  { id: 7, m: 'po' as Match, title: 'Extra Care Support Services', buyer: 'Local authority', value: '£1.5m', due: '18 Dec', urgent: false, type: 'Tender' },
];

export const closing = [
  { day: 'TODAY', d: 20, urgent: true, title: 'Solar Panels – Cairngorms Park', sub: 'Cairngorms National Park Authority' },
  { day: 'TODAY', d: 20, urgent: true, title: 'Maintenance Services 2026', sub: "YMCA St. Paul's Group" },
  { day: 'MON', d: 23, urgent: false, title: 'Electrical Works and Goods Framework', sub: 'Draft submission due' },
  { day: 'FRI', d: 27, urgent: false, title: 'Pool Bunker Construction', sub: 'Clarification window closes' },
];

export const intel = [
  { kind: 'Awards', title: 'Competitor awarded: Coastal Electrical Ltd won a £1.2m framework', sub: 'City & County of Swansea · M&E maintenance', when: '2h ago' },
  { kind: 'PINs', title: 'A buyer you follow published a Prior Information Notice', sub: 'London Ambulance Service NHS Trust · Estates works, Q1 2027', when: '5h ago' },
  { kind: 'Buyers', title: 'Spend signal: Cairngorms National Park Authority renewables', sub: '3 related notices in the last 90 days', when: 'Yesterday' },
  { kind: 'Competitors', title: 'Rival activity: Apex Facilities bid on 4 notices in your regions', sub: 'Facilities management · South West', when: '2 days ago' },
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

export const goals: Record<GoalKey, { label: string; sub: string; headline: string; panels: PanelKey[]; steps: { t: string; p: string; cta: string; to: PanelKey | 'search' }[] }> = {
  find: { label: 'Find new tenders', sub: 'Discover matches', headline: "Let's find tenders worth bidding on.", panels: ['matches', 'closing'],
    steps: [ { t: 'Review your best matches', p: 'Excellent matches fit your profile most closely.', cta: 'View matches', to: 'matches' },
      { t: "Save what's worth a bid", p: 'Saved tenders move straight into your pipeline.', cta: 'Open list', to: 'matches' },
      { t: 'Narrow it down', p: 'Describe what you want in plain English.', cta: 'Try AI Search', to: 'search' } ] },
  deadline: { label: 'Hit a deadline', sub: 'Closing and overdue', headline: 'Here is what needs you before it closes.', panels: ['closing', 'tasks'],
    steps: [ { t: 'Handle what closes today', p: 'Two tenders close today.', cta: 'See deadlines', to: 'closing' },
      { t: 'Clear overdue tasks', p: 'Two team tasks are overdue.', cta: 'Open tasks', to: 'tasks' },
      { t: 'Plan the week', p: 'Check where each bid sits.', cta: 'Open pipeline', to: 'pipeline' } ] },
  intel: { label: 'Research the market', sub: 'Buyers and rivals', headline: 'Know your buyers and competitors.', panels: ['intel'],
    steps: [ { t: 'See who just won', p: 'Awards show where the work is going.', cta: 'View awards', to: 'intel' },
      { t: 'Watch buyer PINs', p: 'Early notices give you time to prepare.', cta: 'View PINs', to: 'intel' },
      { t: 'Look up a buyer', p: 'Search any buyer’s history and spend.', cta: 'Search', to: 'search' } ] },
  bids: { label: 'Progress my bids', sub: 'Pipeline and tasks', headline: "Let's move your bids forward.", panels: ['pipeline', 'tasks'],
    steps: [ { t: 'Check your pipeline', p: 'See every bid by stage.', cta: 'Open pipeline', to: 'pipeline' },
      { t: 'Assign and clear tasks', p: 'Keep your team on track.', cta: 'Open tasks', to: 'tasks' },
      { t: 'Add more opportunities', p: 'Save fresh matches to the pipeline.', cta: 'Find tenders', to: 'matches' } ] },
  improve: { label: 'Improve my matches', sub: 'Tune your results', headline: "Let's sharpen what you see.", panels: ['matches'],
    steps: [ { t: 'Describe your ideal tender', p: 'AI Search learns what you look for.', cta: 'Try AI Search', to: 'search' },
      { t: 'Look wider', p: 'Potential matches broaden the net.', cta: 'View potential', to: 'matches' },
      { t: 'Finish your setup', p: 'Alerts and regions sharpen every match.', cta: 'See checklist', to: 'matches' } ] },
};
