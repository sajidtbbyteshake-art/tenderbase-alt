// Illustrative sample notices for the Core Tender search preview. Not live data.
export type Vehicle = 'Tender' | 'Framework' | 'DPS';
export type Status = 'live' | 'early' | 'awarded' | 'closed';
export type StageLabel = 'Open' | 'PIN' | 'Pipeline' | 'Pre-Tender' | 'Awarded' | 'Closed';

export interface SampleNotice {
  id: string; title: string; buyer: string; vehicle: Vehicle; stage: StageLabel;
  location: string; published: string; deadline: string | null; value: number;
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
  { id: '48213412', title: 'Roof repairs to primary school building', buyer: 'St Clares Primary School Cavan', vehicle: 'Tender', stage: 'Open', location: 'Ireland', published: '2026-12-04', deadline: '2027-01-07', value: 130000 },
  { id: '48213598', title: 'Building fabric upgrade, Aughadreena NS', buyer: 'Aughadreena National School', vehicle: 'Tender', stage: 'Open', location: 'Ireland', published: '2026-12-04', deadline: '2027-01-08', value: 180000 },
  { id: '48202231', title: 'Community health digital services framework', buyer: 'NHS North West Procurement', vehicle: 'Framework', stage: 'Open', location: 'North West', published: '2026-11-28', deadline: '2027-01-22', value: 12000000 },
  { id: '48199870', title: 'Passenger transport services DPS', buyer: 'Kent County Council', vehicle: 'DPS', stage: 'Open', location: 'South East', published: '2026-11-25', deadline: '2027-06-30', value: 8400000 },
  { id: '48190014', title: 'Planned highways maintenance programme 2027–2031', buyer: 'Leeds City Council', vehicle: 'Framework', stage: 'PIN', location: 'Yorkshire', published: '2026-11-20', deadline: null, value: 22000000 },
  { id: '48187745', title: 'Housing repairs and voids contract', buyer: 'Glasgow Housing Association', vehicle: 'Tender', stage: 'Pipeline', location: 'Scotland', published: '2026-11-18', deadline: null, value: 6500000 },
  { id: '48185520', title: 'Market engagement: cloud hosting services', buyer: 'Welsh Government', vehicle: 'Tender', stage: 'Pre-Tender', location: 'Wales', published: '2026-11-15', deadline: '2026-12-20', value: 900000 },
  { id: '48170033', title: 'Facilities management services, civic estate', buyer: 'London Borough of Hounslow', vehicle: 'Tender', stage: 'Awarded', location: 'London', published: '2026-11-02', deadline: null, value: 3200000 },
  { id: '48162290', title: 'Social care placements DPS', buyer: 'Birmingham City Council', vehicle: 'DPS', stage: 'Awarded', location: 'West Midlands', published: '2026-10-28', deadline: null, value: 15000000 },
  { id: '48150118', title: 'Grounds maintenance services', buyer: 'Belfast City Council', vehicle: 'Tender', stage: 'Closed', location: 'Northern Ireland', published: '2026-10-10', deadline: '2026-11-21', value: 420000 },
  { id: '48144401', title: 'Office supplies framework', buyer: 'Crown Commercial Service', vehicle: 'Framework', stage: 'Closed', location: 'United Kingdom', published: '2026-10-01', deadline: '2026-11-14', value: 50000000 },
];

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
    core: f.vehicles.length + (f.value !== 'any' ? 1 : 0),
    dates: (f.datePreset || f.from || f.to ? 1 : 0) + (f.location !== 'all' ? 1 : 0),
    classification: (f.cpv?.length ?? 0) + (f.sme ? 1 : 0),
    parties: (f.buyer?.trim() ? 1 : 0) + (f.supplier?.trim() ? 1 : 0),
    mine: (f.shortlist ? 1 : 0) + (f.tbId?.trim() ? 1 : 0),
  };
}

export function filterNotices(rows: SampleNotice[], f: SearchFilters, ignoreStatus = false) {
  const band = VALUE_BANDS.find((b) => b.id === f.value) ?? VALUE_BANDS[0];
  const q = f.query.trim().toLowerCase();
  return rows.filter((n) =>
    (ignoreStatus || f.status === 'all' || STATUS_OF[n.stage] === f.status) &&
    (f.vehicles.length === 0 || f.vehicles.includes(n.vehicle)) &&
    (f.location === 'all' || n.location === f.location) &&
    n.value >= band.min && n.value < band.max &&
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
