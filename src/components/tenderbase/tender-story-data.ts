// Supplemental design-review content. Never infer missing procurement requirements.
export const qualificationChecks = [
  { title: 'Minimum turnover', value: 'Not stated', note: 'Check the selection questionnaire for financial thresholds.' },
  { title: 'Accreditation', value: 'Not stated', note: 'Confirm required registrations and certifications in the tender documents.' },
  { title: 'Staffing / TUPE', value: 'Not stated', note: 'Check whether staff transfer applies and review any workforce information.' },
  { title: 'Insurance', value: 'Not stated', note: 'Check required cover and limits before deciding to bid.' },
] as const;

// These rows reuse illustrative examples already present in the search and location directories.
export const similarTenderExamples = [
  { title: 'London domiciliary care services', buyer: 'London Borough of Camden', value: '£6m', type: 'DPS', note: 'Home-based care · London' },
  { title: 'Social care placements DPS', buyer: 'Birmingham City Council', value: '£15m', type: 'DPS', note: 'Social care · West Midlands' },
  { title: 'London diagnostic imaging equipment and maintenance', buyer: 'Guy’s and St Thomas’ NHS Foundation Trust', value: '£2.4m', type: 'Tender', note: 'Wider healthcare · London' },
] as const;

export function annualisedValue(total: number | null, months: number | null): number | null {
  if (total === null || months === null || !Number.isFinite(total) || !Number.isFinite(months) || total <= 0 || months <= 0) return null;
  return Math.round(total * 12 / months);
}

export function deadlinePosition(published: string, deadline: string, asOf: string) {
  const start = Date.parse(published), end = Date.parse(deadline), today = Date.parse(asOf);
  if (![start, end, today].every(Number.isFinite) || end <= start) return null;
  return {
    progress: Math.max(0, Math.min(100, (today - start) / (end - start) * 100)),
    daysRemaining: Math.ceil((end - today) / 86400000),
  };
}

// AI summary templates: fixed wording with {variables} filled from each notice.
export type Segment = { text: string; variable: boolean; key?: string };
export function fillTemplate(template: string, vars: Record<string, string>): Segment[] {
  return template.split(/(\{[a-zA-Z]+\})/).filter(Boolean).map(part => {
    const key = /^\{([a-zA-Z]+)\}$/.exec(part)?.[1];
    return key ? { text: vars[key] ?? 'Not stated', variable: true, key } : { text: part, variable: false };
  });
}
export const summaryTemplate = '{buyer} is inviting bids for {subject} in {location}. The contract has an estimated value of {value} and is expected to run from {start} to {end}. It is published as a {noticeType} under the {procedure} procedure, with bids due by {deadline}. The opportunity is {sme} and sits in the {sector} sector under CPV {cpv}.';
export const keyPointTemplates = [
  'Lots: this tender is {lots}.',
  'Contract period: {start} to {end} ({duration}); extension options are {extension}.',
  'How to bid: submit your response through {portal} before {deadline}.',
  'Award criteria: {criteria}; weightings are {weighting}.',
  'Who can bid: {sme}; VCSE suitability is {vcse}.',
  'Place of delivery: {location}.',
  'Legal basis: {noticeType} published under {regime}.',
] as const;
export const buyerAboutTemplates = [
  'We hold {notices} notices from {buyer}, including {recent} tenders from the last 12 months and {open} open now.',
  'It most often buys {categories}.',
  'Its awarded contracts are usually worth {low} to {high} (median {median}, from {awards} awards).',
] as const;

export function awardShare(part: number, total: number): number | null {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0 || part < 0 || part > total) return null;
  return Math.round(part / total * 100);
}

// Illustrative buyer figures and notices for design review, not live records.
export const buyerSample = { notices: '214', recent: '96', open: '7', categories: 'Health & Social Care, Construction & Works and IT & Software', low: '£68k', high: '£1.2m', median: '£420k', awards: 38, smeAwards: 16 };
export const moreBuyerTenders = [
  { title: 'Supported living and extra care framework', type: 'Framework', when: 'Closes 14th Dec 2026', value: '£4.2M' },
  { title: 'Community equipment and telecare service', type: 'Tender', when: 'Closes 18th Dec 2026', value: '£1.5M' },
  { title: 'Children’s centres cleaning and caretaking', type: 'Tender', when: 'Closes 9th Dec 2026', value: '£380K' },
  { title: 'Highways reactive maintenance term contract', type: 'PIN', when: 'Expected Feb 2027', value: '£6M' },
] as const;
export const relatedTerms = ['homecare services', 'domiciliary care', 'carers short breaks', 'respite care', 'adult social care', 'supported living', 'personal care services', 'community support services', 'social care london', 'hounslow council tenders'] as const;
