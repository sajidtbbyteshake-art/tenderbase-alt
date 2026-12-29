import { getLocation } from './location-data';
export function showTenderSection(id: string, guest: boolean): boolean {
  return !guest || (id !== 'activity' && id !== 'workspace');
}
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
export const summaryStages = ['PIN', 'Pipeline', 'Pre-Tender', 'Open', 'Closed', 'Awarded'] as const;
export type SummaryStage = typeof summaryStages[number];
export function isAwardedStage(stage: SummaryStage): boolean {
  return stage === 'Awarded';
}
// Fictional award for visual reference only, not a published Hounslow award.
export const tenderAwardExamples = [
  { supplier: 'Westbrook Care Services', date: '18th Dec 2026', value: '£1M', scope: 'Home care services and carers’ short breaks', lots: 'Single contract · no separate lots' },
] as const;
export const summaryTemplates: Record<SummaryStage, string> = {
  PIN: '{buyer} has published early information about {subject} in {location}. This notice helps suppliers understand planned requirements in the {sector} sector under CPV {cpv}. The anticipated contract period is {start} to {end}, with an estimated value of {value}. Check the notice for engagement instructions and any future competition dates.',
  Pipeline: '{buyer} has identified {subject} in {location} as a planned procurement opportunity in the {sector} sector under CPV {cpv}. The anticipated value is {value}, with a planned contract period of {start} to {end}. This pipeline entry is not an invitation to bid; check subsequent notices for confirmed requirements and dates.',
  'Pre-Tender': '{buyer} is preparing procurement for {subject} in {location}, in the {sector} sector under CPV {cpv}. The anticipated contract value is {value} and the planned period is {start} to {end}. Check the notice for market-engagement or participation instructions; the bidding arrangements will be confirmed in the tender notice.',
  Open: summaryTemplate,
  Closed: 'The bidding deadline of {deadline} has passed for {buyer}’s procurement of {subject} in {location}. The opportunity falls within the {sector} sector under CPV {cpv}, with an estimated value of {value} and an expected contract period of {start} to {end}. Check subsequent notices for an award decision or changes; a closed tender does not by itself confirm an award.',
  Awarded: '{buyer} has published an award for {subject} in {location}, in the {sector} sector under CPV {cpv}. The recorded awarded value is {awardedValue}, with {supplierCount} suppliers named in the award notice. The contract period is {start} to {end}. Check the award notice for supplier names, lot allocations and the final contract terms.',
};
export function supplierHistoryText(count: number | null): string {
  if (count === null || !Number.isInteger(count) || count < 0) return 'Supplier count not stated in the available contract records.';
  return `${count} ${count === 1 ? 'supplier' : 'suppliers'}`;
}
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

// Illustrative predecessor-contract figures for design review, not verified award records.
export const contractHistory = [
  { label: 'Predecessor contract', value: 'Hounslow Domiciliary Care Framework (2021–2026)' },
  { label: 'Previous value', value: '£14.2M awarded' },
  { label: 'Recorded suppliers', value: supplierHistoryText(3) },
] as const;

// Region names on a notice link to a location page only where one exists.
export function locationSlug(region: string): string | null {
  const slug = region.trim().toLowerCase().replace(/\s+/g, '-');
  return getLocation(slug) ? slug : null;
}

// FAQ templates: fixed wording with {variables} filled from each notice, same as the summary.
export const faqTemplates = [
  { q: 'When is the deadline for this {buyer} tender?', a: 'Bids are due by {deadline}. The notice was published on {published}.' },
  { q: 'What is {buyer} buying?', a: '{buyer} is buying {subject} in {location}. It is classified in the {sector} sector under CPV {cpv}.' },
  { q: 'Can small businesses bid for this tender?', a: 'The opportunity is {sme}. VCSE suitability is {vcse}.' },
  { q: 'Is this tender divided into lots?', a: 'This tender is {lots}.' },
  { q: 'When does the contract start and end?', a: 'The contract is expected to run from {start} to {end} ({duration}). Extension options are {extension}.' },
  { q: 'Which procurement procedure is used?', a: 'It is a {noticeType} run under the {procedure} procedure and published under {regime}.' },
  { q: 'How do I get the tender documents?', a: 'Responses are submitted through {portal}. Tenderbase can also request the published documents for you.' },
] as const;
const plain = (template: string, vars: Record<string, string>) => fillTemplate(template, vars).map(s => s.text).join('');
export function faqJsonLd(vars: Record<string, string>) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqTemplates.map(f => ({ '@type': 'Question', name: plain(f.q, vars), acceptedAnswer: { '@type': 'Answer', text: plain(f.a, vars) } })),
  };
}
