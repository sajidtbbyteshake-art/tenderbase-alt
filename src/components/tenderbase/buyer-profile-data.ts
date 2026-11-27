/** Illustrative sample profile for layout design. Replace with verified buyer data before publishing as live. */
export const buyer = {
  name: 'Hampshire and Isle of Wight Constabulary',
  type: 'Police authority',
  region: 'South East England',
  county: 'Hampshire',
  address: 'Strategic Headquarters, Leigh Road, Eastleigh, SO50 9SJ, England',
  website: 'https://www.hampshire.police.uk',
  portal: 'Find a Tender / Contracts Finder',
  inbox: 'Procurement team (via tender portal)',
  frequency: 'Every 2–3 days',
  updated: '9 Nov 2026',
};

export const kpis = [
  { label: 'Total notices', value: '108', note: '+14% vs last year', tone: 'teal' },
  { label: 'Awarded contracts', value: '79', note: '73% award rate', tone: 'green' },
  { label: 'Awarded value', value: '£17.4m', note: 'Till date', tone: 'orange' },
  { label: 'Value awarded to SME', value: '£7.3m', note: 'Till date', tone: 'teal' },
] as const;

export const monthly = [
  ['Nov', 3], ['Dec', 6], ['Jan', 9], ['Feb', 4], ['Mar', 14], ['Apr', 12],
  ['May', 10], ['Jun', 16], ['Jul', 27], ['Aug', 17], ['Sep', 16], ['Oct', 14],
].map(([month, notices]) => ({ month: month as string, notices: notices as number }));

export const spend = [
  ['Q1 24', 1.2], ['Q2 24', 2.8], ['Q3 24', 1.6], ['Q4 24', 4.1], ['Q1 25', 1.9], ['Q2 25', 3.4],
  ['Q3 25', 2.2], ['Q4 25', 5.6], ['Q1 26', 2.6], ['Q2 26', 3.9], ['Q3 26', 2.9],
].map(([q, value]) => ({ q: q as string, value: value as number }));

export const categories = [
  { name: 'IT & software services', cpv: '72000000', share: 28, color: 'var(--primary)' },
  { name: 'Police & security equipment', cpv: '35000000', share: 21, color: 'var(--notice-blue)' },
  { name: 'Vehicles & fleet', cpv: '34000000', share: 16, color: 'var(--notice-tender)' },
  { name: 'Facilities & building works', cpv: '45000000', share: 13, color: 'var(--notice-violet)' },
  { name: 'Health & forensic services', cpv: '85000000', share: 12, color: 'var(--notice-green)' },
  { name: 'Business & consultancy services', cpv: '79000000', share: 4, color: 'var(--notice-neutral)' },
  { name: 'Cleaning services', cpv: '90910000', share: 3, color: 'var(--notice-green)' },
  { name: 'Training & education services', cpv: '80000000', share: 2, color: 'var(--notice-tender)' },
  { name: 'Office supplies', cpv: '30192000', share: 1, color: 'var(--notice-blue)' },
];

export type Stage = 'Open' | 'PIN' | 'Awarded' | 'Closed' | 'Framework';
export const tenders: { id: string; title: string; stage: Stage; cpv: string; published: string; deadline: string; value: string }[] = [
  { id: '48271936', title: 'Supply and installation of custody suite CCTV upgrade', stage: 'Open', cpv: 'Security', published: '9 Nov 2026', deadline: '20 Nov 2026', value: '£640k' },
  { id: '48271912', title: 'Fleet telematics and vehicle tracking services', stage: 'Open', cpv: 'Fleet', published: '4 Nov 2026', deadline: '1 Dec 2026', value: '£1.2m' },
  { id: '48271875', title: 'Digital evidence management platform renewal', stage: 'PIN', cpv: 'IT', published: '28 Oct 2026', deadline: 'Expected Q1 2027', value: '£2.4m' },
  { id: '48271830', title: 'Forensic toxicology and DNA analysis services', stage: 'Framework', cpv: 'Forensics', published: '20 Oct 2026', deadline: '18 Nov 2026', value: '£3.1m' },
  { id: '48271794', title: 'Estate cleaning and hygiene services – Eastleigh HQ', stage: 'Awarded', cpv: 'Facilities', published: '2 Oct 2026', deadline: 'Awarded 30 Oct 2026', value: '£480k' },
  { id: '48271751', title: 'Body-worn video cameras and docking stations', stage: 'Awarded', cpv: 'Security', published: '18 Sep 2026', deadline: 'Awarded 22 Oct 2026', value: '£1.9m' },
  { id: '48271708', title: 'Occupational health and wellbeing provision', stage: 'Closed', cpv: 'Health', published: '9 Sep 2026', deadline: '7 Oct 2026', value: '£750k' },
  { id: '48271662', title: 'Network infrastructure refresh across 23 stations', stage: 'Open', cpv: 'IT', published: '1 Sep 2026', deadline: '25 Nov 2026', value: '£2.8m' },
];

export const suppliers = [
  { name: 'Axon Public Safety UK', awards: 6, value: '£4.2m', trade: 'Security equipment', last: 'Oct 2026', renewal: '2028' },
  { name: 'Lex Autolease', awards: 4, value: '£3.6m', trade: 'Fleet & vehicles', last: 'Jul 2026', renewal: '2027' },
  { name: 'Computacenter', awards: 5, value: '£2.9m', trade: 'IT infrastructure', last: 'Jun 2026', renewal: '2027' },
  { name: 'Eurofins Forensic Services', awards: 3, value: '£2.1m', trade: 'Forensic services', last: 'Mar 2026', renewal: '2026' },
  { name: 'Mitie', awards: 3, value: '£1.4m', trade: 'Facilities management', last: 'Oct 2026', renewal: '2029' },
];

export const contacts = [
  { role: 'Head of Procurement & Commercial', name: 'Alison Kevan', dept: 'Joint Commercial Services', areas: 'All categories', email: 'akevan@hampshire.police.uk', phone: '+44 1962 868200' },
  { role: 'Category Manager – Digital & Technology', name: 'Marcus Vance', dept: 'Joint Commercial Services', areas: 'IT, software, networks', email: 'mvance@hampshire.police.uk', phone: '+44 7901 008901' },
  { role: 'Category Manager – Fleet & Estates', name: 'Claire McGraw', dept: 'Estates & Fleet', areas: 'Vehicles, facilities, works', email: 'cmcgraw@hampshire.police.uk', phone: '+44 1962 868215' },
  { role: 'Contracts Officer', name: 'David Robb', dept: 'Joint Commercial Services', areas: 'Forensics, health, services', email: 'drobb@hampshire.police.uk', phone: '+44 1962 868230' },
  { role: 'Commercial Director', name: 'John Quinn', dept: 'Joint Commercial Services', areas: 'Strategy & major contracts', email: 'jquinn@hampshire.police.uk', phone: '+44 7901 008945' },
];

export const similarBuyers = ['Thames Valley Police', 'Sussex Police', 'Dorset Police', 'Surrey Police'];

/** Example comparison data (illustrative). Relevance = shared buyer type, region and CPV categories. */
export type ComparedBuyer = { name: string; relevance: number; reasons: string[]; notices: string; awarded: string; sme: string; frameworks: string; topCategory: string };
export const comparisonMetrics: { key: keyof Omit<ComparedBuyer, 'name' | 'relevance' | 'reasons'>; label: string }[] = [
  { key: 'notices', label: 'Notices (12 months)' },
  { key: 'awarded', label: 'Awarded value (till date)' },
  { key: 'sme', label: 'Awards to SMEs' },
  { key: 'frameworks', label: 'Via frameworks' },
  { key: 'topCategory', label: 'Top category' },
];
export const thisBuyerComparison = { notices: '96', awarded: '£184m', sme: '42%', frameworks: '61%', topCategory: 'IT services' };
export const comparedBuyers: ComparedBuyer[] = [
  { name: 'Thames Valley Police', relevance: 92, reasons: ['Police authority', 'South East', '4 shared categories'], notices: '112', awarded: '£211m', sme: '38%', frameworks: '66%', topCategory: 'IT services' },
  { name: 'Sussex Police', relevance: 87, reasons: ['Police authority', 'South East', '3 shared categories'], notices: '74', awarded: '£139m', sme: '45%', frameworks: '58%', topCategory: 'Vehicles & fleet' },
  { name: 'Surrey Police', relevance: 81, reasons: ['Police authority', 'South East', '3 shared categories'], notices: '68', awarded: '£121m', sme: '40%', frameworks: '63%', topCategory: 'IT services' },
  { name: 'Dorset Police', relevance: 74, reasons: ['Police authority', 'South West', '2 shared categories'], notices: '51', awarded: '£88m', sme: '49%', frameworks: '55%', topCategory: 'Facilities management' },
];
