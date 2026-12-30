// Illustrative sample notices for the Core Tender search preview. Not live data.
export type Vehicle = 'Tender' | 'Framework' | 'DPS';
export type Status = 'live' | 'early' | 'awarded' | 'closed';
export type StageLabel = 'Open' | 'PIN' | 'Pipeline' | 'Pre-Tender' | 'Awarded' | 'Closed';

export interface SampleNotice {
  id: string; title: string; buyer: string; vehicle: Vehicle; stage: StageLabel;
  location: string; published: string; deadline: string | null; value: number | null;
}

export const STATUS_OF: Record<StageLabel, Status> = {
  Open: 'live', PIN: 'early', Pipeline: 'early', 'Pre-Tender': 'early', Awarded: 'awarded', Closed: 'closed',
};

export const STATUS_TABS: { id: Status | 'all'; label: string; hint: string }[] = [
  { id: 'all', label: 'All', hint: 'Every notice' },
  { id: 'live', label: 'Live', hint: 'Open to bid now' },
  { id: 'early', label: 'Early stage', hint: 'PINs, pipeline and pre-tender notices' },
  { id: 'awarded', label: 'Awarded', hint: 'Who won and for how much' },
  { id: 'closed', label: 'Closed', hint: 'Deadline passed, not yet awarded' },
];

export const VEHICLES: { id: Vehicle; hint: string }[] = [
  { id: 'Tender', hint: 'One-off contract' },
  { id: 'Framework', hint: 'Fixed supplier list' },
  { id: 'DPS', hint: 'Open to join anytime' },
];

export const SAMPLE_NOTICES: SampleNotice[] = [
  { id: '48213307', title: 'Provision of hot meals under the School Meals Scheme', buyer: 'Scoil Eoin Phóil', vehicle: 'Tender', stage: 'Open', location: 'Ireland', published: '2026-12-04', deadline: '2027-01-17', value: 45950000 },
  { id: '48213412', title: 'Roof repairs to primary school building', buyer: 'St Clares Primary School Cavan', vehicle: 'Tender', stage: 'Open', location: 'Ireland', published: '2026-12-04', deadline: '2026-12-10', value: 130000 },
  { id: '48213598', title: 'Building fabric upgrade, Aughadreena NS', buyer: 'Aughadreena National School', vehicle: 'Tender', stage: 'Open', location: 'Ireland', published: '2026-12-04', deadline: '2026-12-28', value: 1 },
  { id: '48202231', title: 'Community health digital services framework', buyer: 'NHS North West Procurement', vehicle: 'Framework', stage: 'Open', location: 'North West', published: '2026-11-28', deadline: '2027-01-22', value: 12000000 },
  { id: '48199870', title: 'Passenger transport services DPS', buyer: 'Kent County Council', vehicle: 'DPS', stage: 'Open', location: 'South East', published: '2026-11-25', deadline: '2027-06-30', value: 8400000 },
  { id: '48190014', title: 'Planned highways maintenance programme 2027–2031', buyer: 'Leeds City Council', vehicle: 'Framework', stage: 'PIN', location: 'Yorkshire', published: '2026-11-20', deadline: null, value: null },
  { id: '48187745', title: 'Housing repairs and voids contract', buyer: 'Glasgow Housing Association', vehicle: 'Tender', stage: 'Pipeline', location: 'Scotland', published: '2026-11-18', deadline: null, value: 6500000 },
  { id: '48185520', title: 'Market engagement: cloud hosting services', buyer: 'Welsh Government', vehicle: 'Tender', stage: 'Pre-Tender', location: 'Wales', published: '2026-11-15', deadline: '2026-12-20', value: 900000 },
  { id: '48170033', title: 'Facilities management services, civic estate', buyer: 'London Borough of Hounslow', vehicle: 'Tender', stage: 'Awarded', location: 'London', published: '2026-11-02', deadline: null, value: 3200000 },
  { id: '48162290', title: 'Social care placements DPS', buyer: 'Birmingham City Council', vehicle: 'DPS', stage: 'Awarded', location: 'West Midlands', published: '2026-10-28', deadline: null, value: 15000000 },
  { id: '48150118', title: 'Grounds maintenance services', buyer: 'Belfast City Council', vehicle: 'Tender', stage: 'Closed', location: 'Northern Ireland', published: '2026-10-10', deadline: '2026-11-21', value: 420000 },
  { id: '48144401', title: 'Office supplies framework', buyer: 'Crown Commercial Service', vehicle: 'Framework', stage: 'Closed', location: 'United Kingdom', published: '2026-10-01', deadline: '2026-11-14', value: 50000000 },
];

export type Match = 'Excellent' | 'Good' | 'Potential';
export const MATCHES: { id: Match; dots: number; hint: string }[] = [
  { id: 'Excellent', dots: 3, hint: 'Strong fit with your profile' },
  { id: 'Good', dots: 2, hint: 'Fits most of your profile' },
  { id: 'Potential', dots: 1, hint: 'Partial fit, worth a look' },
];

export type KeywordMode = 'contains' | 'exact' | 'exclude';
export interface Keyword { term: string; mode: KeywordMode }
export const KEYWORD_MODES: { id: KeywordMode; label: string; hint: string }[] = [
  { id: 'contains', label: 'Contains', hint: 'Has all these words, any order' },
  { id: 'exact', label: 'Exact phrase', hint: 'Has this exact wording' },
  { id: 'exclude', label: 'Exclude', hint: 'Hides notices with these words' },
];

// Illustrative match level, team activity and description, keyed by Tenderbase ID.
export const INSIGHT: Record<string, { match: Match; views: number; seen: boolean; description: string }> = {
  '48213307': { match: 'Excellent', views: 10, seen: true, description: 'Daily preparation and delivery of hot meals for pupils.' },
  '48213412': { match: 'Good', views: 1, seen: true, description: 'Replacement of slate, flashings and rainwater goods.' },
  '48213598': { match: 'Good', views: 0, seen: false, description: 'External insulation, window replacement and roof works.' },
  '48202231': { match: 'Excellent', views: 4, seen: true, description: 'Digital patient records, software and support for community care.' },
  '48199870': { match: 'Potential', views: 2, seen: false, description: 'Home to school and adult social care transport routes.' },
  '48190014': { match: 'Good', views: 3, seen: true, description: 'Resurfacing, drainage and winter maintenance.' },
  '48187745': { match: 'Excellent', views: 6, seen: true, description: 'Responsive repairs and empty property refurbishment.' },
  '48185520': { match: 'Potential', views: 1, seen: false, description: 'Early discussion with suppliers of hosting and managed services.' },
  '48170033': { match: 'Good', views: 5, seen: true, description: 'Cleaning, security and building maintenance.' },
  '48162290': { match: 'Potential', views: 0, seen: false, description: 'Residential and supported living placements.' },
  '48150118': { match: 'Good', views: 2, seen: true, description: 'Grass cutting, planting and parks upkeep.' },
  '48144401': { match: 'Potential', views: 0, seen: false, description: 'Stationery, paper and printer consumables.' },
};

/** Missing or token values such as £1 are placeholders, not real contract values. */
export const statedValue = (v: number | null) => (v === null || v < 1000 ? null : v);

export function deadlineTone(deadline: string, today: string): 'past' | 'urgent' | 'soon' | 'later' {
  const days = Math.round((Date.parse(deadline) - Date.parse(today)) / 864e5);
  return days < 0 ? 'past' : days <= 7 ? 'urgent' : days <= 30 ? 'soon' : 'later';
}

/** "Type: Tender +2" */
export const groupLabel = (name: string, values: string[]) => `${name}: ${values[0] ?? ''}${values.length > 1 ? ` +${values.length - 1}` : ''}`;

export function addKeyword(f: SearchFilters, raw: string, mode: KeywordMode): SearchFilters {
  const term = raw.trim().replace(/\s+/g, ' ');
  if (!term) return f;
  const rest = (f.keywords ?? []).filter((k) => k.term.toLowerCase() !== term.toLowerCase());
  return { ...f, keywords: [...rest, { term, mode }] };
}

function matchesKeyword(n: SampleNotice, k: Keyword) {
  const text = `${n.title} ${INSIGHT[n.id]?.description ?? ''} ${n.buyer}`.toLowerCase();
  const term = k.term.toLowerCase();
  if (k.mode === 'exact') return ` ${text.replace(/[^\p{L}\p{N}]+/gu, ' ')} `.includes(` ${term.replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `);
  const all = term.split(' ').every((w) => text.includes(w));
  return k.mode === 'exclude' ? !all : all;
}

export type SortKey = 'default' | 'relevance' | 'published' | 'deadline' | 'value' | 'title';
export function sortNotices(rows: SampleNotice[], key: SortKey, desc: boolean) {
  if (key === 'default') return rows;
  const val = (n: SampleNotice) => key === 'relevance' ? MATCHES.find((m) => m.id === INSIGHT[n.id]?.match)?.dots ?? null
    : key === 'value' ? statedValue(n.value) : n[key];
  return [...rows].sort((a, b) => {
    const x = val(a), y = val(b);
    if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1; // not stated always last
    const c = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
    return desc ? -c : c;
  });
}

export function matchCounts(rows: SampleNotice[], f: SearchFilters) {
  const out: Record<Match, number> = { Excellent: 0, Good: 0, Potential: 0 };
  filterNotices(rows, { ...f, relevance: [] }).forEach((n) => { const m = INSIGHT[n.id]?.match; if (m) out[m] += 1; });
  return out;
}

export const VALUE_BANDS = [
  { id: 'any', label: 'Any value', min: 0, max: Infinity },
  { id: 'u250', label: 'Under £250K', min: 0, max: 250000 },
  { id: '250-1m', label: '£250K – £1M', min: 250000, max: 1000000 },
  { id: '1-10m', label: '£1M – £10M', min: 1000000, max: 10000000 },
  { id: 'o10m', label: 'Over £10M', min: 10000000, max: Infinity },
] as const;

export const CPV_SECTORS = ['Construction', 'Health & social care', 'IT & digital', 'Facilities & maintenance', 'Transport', 'Education & catering', 'Office supplies'] as const;

// Illustrative extra attributes, keyed by Tenderbase ID.
export const EXTRA: Record<string, { cpv: string; sme: boolean; supplier?: string; shortlisted?: boolean }> = {
  '48213307': { cpv: 'Education & catering', sme: true, shortlisted: true },
  '48213412': { cpv: 'Construction', sme: true },
  '48213598': { cpv: 'Construction', sme: true, shortlisted: true },
  '48202231': { cpv: 'IT & digital', sme: false },
  '48199870': { cpv: 'Transport', sme: true },
  '48190014': { cpv: 'Construction', sme: false },
  '48187745': { cpv: 'Construction', sme: true },
  '48185520': { cpv: 'IT & digital', sme: true, shortlisted: true },
  '48170033': { cpv: 'Facilities & maintenance', sme: false, supplier: 'Mitie Group' },
  '48162290': { cpv: 'Health & social care', sme: true, supplier: 'Care Partners Ltd' },
  '48150118': { cpv: 'Facilities & maintenance', sme: true },
  '48144401': { cpv: 'Office supplies', sme: false },
};

export type DateField = 'published' | 'deadline';
export const DATE_PRESETS: Record<DateField, { id: string; label: string; days: number }[]> = {
  published: [{ id: 'p7', label: 'Last 7 days', days: -7 }, { id: 'p30', label: 'Last 30 days', days: -30 }, { id: 'p90', label: 'Last 3 months', days: -90 }],
  deadline: [{ id: 'd7', label: 'Next 7 days', days: 7 }, { id: 'd30', label: 'Next 30 days', days: 30 }, { id: 'd90', label: 'Next 3 months', days: 90 }],
};
export const SEARCH_TODAY = '2026-12-04';

export interface SearchFilters {
  status: Status | 'all'; vehicles: Vehicle[]; location: string; value: string; query: string;
  dateField?: DateField | undefined; datePreset?: string | undefined; from?: string | undefined; to?: string | undefined;
  cpv?: string[] | undefined; sme?: boolean | undefined; buyer?: string | undefined; supplier?: string | undefined;
  relevance?: Match[] | undefined; keywords?: Keyword[] | undefined;
  shortlist?: boolean | undefined; tbId?: string | undefined;
}

function inDateRange(n: SampleNotice, f: SearchFilters) {
  const field = f.dateField ?? 'deadline';
  const d = n[field];
  let from = f.from, to = f.to;
  const preset = f.datePreset && DATE_PRESETS[field].find((p) => p.id === f.datePreset);
  if (preset) {
    const t = new Date(SEARCH_TODAY); const o = new Date(t.getTime() + preset.days * 864e5);
    const iso = (x: Date) => x.toISOString().slice(0, 10);
    [from, to] = preset.days < 0 ? [iso(o), iso(t)] : [iso(t), iso(o)];
  }
  if (!from && !to) return true;
  if (!d) return false;
  return (!from || d >= from) && (!to || d <= to);
}

/** Number of active filters in each side-panel section. */
export function sectionCounts(f: SearchFilters) {
  return {
    core: f.vehicles.length + (f.value !== 'any' ? 1 : 0) + (f.relevance?.length ?? 0) + (f.keywords?.length ?? 0),
    dates: (f.datePreset || f.from || f.to ? 1 : 0) + (f.location !== 'all' ? 1 : 0),
    classification: (f.cpv?.length ?? 0) + (f.sme ? 1 : 0),
    parties: (f.buyer?.trim() ? 1 : 0) + (f.supplier?.trim() ? 1 : 0),
    mine: (f.shortlist ? 1 : 0) + (f.tbId?.trim() ? 1 : 0),
  };
}

const inBand = (v: number | null, min: number, max: number) => v !== null && v >= min && v < max;

export function filterNotices(rows: SampleNotice[], f: SearchFilters, ignoreStatus = false) {
  const band = VALUE_BANDS.find((b) => b.id === f.value) ?? VALUE_BANDS[0];
  const q = f.query.trim().toLowerCase();
  return rows.filter((n) =>
    (ignoreStatus || f.status === 'all' || STATUS_OF[n.stage] === f.status) &&
    (f.vehicles.length === 0 || f.vehicles.includes(n.vehicle)) &&
    (f.location === 'all' || n.location === f.location) &&
    (band.id === 'any' || inBand(statedValue(n.value), band.min, band.max)) &&
    (!f.relevance?.length || f.relevance.some((m) => m === INSIGHT[n.id]?.match)) &&
    (f.keywords ?? []).every((k) => matchesKeyword(n, k)) &&
    (!q || `${n.title} ${n.buyer}`.toLowerCase().includes(q)) &&
    inDateRange(n, f) &&
    (!f.cpv?.length || f.cpv.includes(EXTRA[n.id]?.cpv ?? '')) &&
    (!f.sme || !!EXTRA[n.id]?.sme) &&
    (!f.buyer?.trim() || n.buyer.toLowerCase().includes(f.buyer.trim().toLowerCase())) &&
    (!f.supplier?.trim() || (EXTRA[n.id]?.supplier ?? '').toLowerCase().includes(f.supplier.trim().toLowerCase())) &&
    (!f.shortlist || !!EXTRA[n.id]?.shortlisted) &&
    (!f.tbId?.trim() || n.id.includes(f.tbId.trim())));
}

export function statusCounts(rows: SampleNotice[], f: SearchFilters) {
  const base = filterNotices(rows, f, true);
  const out: Record<string, number> = { all: base.length, live: 0, early: 0, awarded: 0, closed: 0 };
  base.forEach((n) => { out[STATUS_OF[n.stage]]! += 1; });
  return out;
}
