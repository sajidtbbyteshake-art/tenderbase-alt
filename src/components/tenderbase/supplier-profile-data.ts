/** Illustrative sample supplier for layout design. The company, contracts and figures are invented — replace with verified award data before publishing as live. */
export const AS_OF = '2026-12-08';

export const supplier = {
  name: 'Harlow & Reed Building Services Ltd',
  trade: 'Building repair & refurbishment contractor',
  town: 'Slough',
  region: 'South East England',
  size: 'SME · 50–249 employees',
  trades: 'Void works, responsive repairs, planned refurbishment, fire safety',
};

export type Contract = {
  id: string; title: string; buyer: string; category: string; region: string;
  awarded: string; start: string; end: string; valueK: number; route: 'Open tender' | 'Framework call-off';
};

export const contracts: Contract[] = [
  { id: '48350127', title: 'Void property works and re-let repairs', buyer: 'Slough Borough Council', category: 'Building repair & maintenance', region: 'South East', awarded: '2026-12-01', start: '2026-12-01', end: '2028-11-30', valueK: 300, route: 'Open tender' },
  { id: '48341862', title: 'Planned kitchen and bathroom replacement programme', buyer: 'Reading Borough Council', category: 'Refurbishment works', region: 'South East', awarded: '2026-09-14', start: '2026-10-01', end: '2029-09-30', valueK: 2400, route: 'Framework call-off' },
  { id: '48329540', title: 'Responsive repairs – sheltered housing schemes', buyer: 'Wokingham Borough Council', category: 'Building repair & maintenance', region: 'South East', awarded: '2026-05-20', start: '2026-06-01', end: '2028-05-31', valueK: 860, route: 'Open tender' },
  { id: '48317209', title: 'Fire door replacement and compartmentation works', buyer: 'The Hillingdon Hospitals NHS Foundation Trust', category: 'Fire safety works', region: 'London', awarded: '2026-02-09', start: '2026-03-01', end: '2027-02-28', valueK: 1150, route: 'Framework call-off' },
  { id: '48298774', title: 'External decoration and roofing repairs – Lot 2', buyer: 'Buckinghamshire Council', category: 'Roofing works', region: 'South East', awarded: '2025-10-06', start: '2025-11-01', end: '2027-04-30', valueK: 720, route: 'Open tender' },
  { id: '48276315', title: 'Teaching block summer refurbishment works', buyer: 'University of Surrey', category: 'Refurbishment works', region: 'South East', awarded: '2025-05-12', start: '2025-07-01', end: '2025-09-30', valueK: 540, route: 'Framework call-off' },
  { id: '48251098', title: 'Void property works – term contract', buyer: 'Slough Borough Council', category: 'Building repair & maintenance', region: 'South East', awarded: '2024-11-18', start: '2024-12-01', end: '2026-11-30', valueK: 1300, route: 'Open tender' },
  { id: '48230461', title: 'Communal area refurbishment', buyer: 'London Borough of Hounslow', category: 'Refurbishment works', region: 'London', awarded: '2024-06-03', start: '2024-07-01', end: '2027-06-30', valueK: 980, route: 'Open tender' },
  { id: '48204926', title: 'Damp and mould remediation programme', buyer: 'Reading Borough Council', category: 'Building repair & maintenance', region: 'South East', awarded: '2023-09-25', start: '2023-10-01', end: '2025-09-30', valueK: 640, route: 'Framework call-off' },
  { id: '48187350', title: 'Minor works and adaptations', buyer: 'Oxford University Hospitals NHS Foundation Trust', category: 'Building repair & maintenance', region: 'South East', awarded: '2023-03-13', start: '2023-04-01', end: '2027-03-31', valueK: 450, route: 'Open tender' },
];

export const cpvCodes: Record<string, string> = {
  'Refurbishment works': '45453100',
  'Building repair & maintenance': '50700000',
  'Fire safety works': '45343000',
  'Roofing works': '45261000',
};

/** Every public sector group shown in the buyer sector mix, including those with no awards. */
export const SECTORS = ['Local government', 'NHS & healthcare', 'Education', 'Blue light & police', 'Central government', 'Housing associations'] as const;
export const buyerSectors: Record<string, (typeof SECTORS)[number]> = {
  'Slough Borough Council': 'Local government',
  'Reading Borough Council': 'Local government',
  'Wokingham Borough Council': 'Local government',
  'Buckinghamshire Council': 'Local government',
  'London Borough of Hounslow': 'Local government',
  'The Hillingdon Hospitals NHS Foundation Trust': 'NHS & healthcare',
  'Oxford University Hospitals NHS Foundation Trust': 'NHS & healthcare',
  'University of Surrey': 'Education',
};
export const sectorOf = (buyer: string): string => buyerSectors[buyer] ?? 'Other';

export const similarSuppliers = ['Calder Property Maintenance', 'Thameside Building Contractors', 'Northway Refurbishment', 'Elmbridge Roofing & Repairs'];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const parts = (iso: string) => { const [y = 0, m = 1, d = 1] = iso.split('-').map(Number); return { y, m, d }; };

export function fmtDate(iso: string) { const { y, m, d } = parts(iso); return `${d} ${MONTHS[m - 1] ?? ''} ${y}`; }
export function fmtValue(k: number) { return k >= 1000 ? `£${(k / 1000).toFixed(1).replace(/\.0$/, '')}m` : `£${k}k`; }

/** A contract is active from its start date up to and including its end date. */
export const isActive = (c: Contract, asOf = AS_OF) => c.start <= asOf && c.end >= asOf;

/** Whole months between the reference date and a later date. */
export function monthsUntil(iso: string, asOf = AS_OF) {
  const a = parts(asOf), b = parts(iso);
  return (b.y - a.y) * 12 + (b.m - a.m) - (b.d < a.d ? 1 : 0);
}

/** Contracts still running that end within the next 12 months, soonest first. */
export function endingSoon(rows = contracts, asOf = AS_OF) {
  const { y } = parts(asOf);
  const limit = `${y + 1}${asOf.slice(4)}`;
  return rows.filter(c => c.end >= asOf && c.end <= limit).sort((a, b) => a.end.localeCompare(b.end));
}

export function stats(rows = contracts, asOf = AS_OF) {
  const values = rows.map(c => c.valueK).sort((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  const median = values.length % 2 ? values[mid] ?? 0 : ((values[mid - 1] ?? 0) + (values[mid] ?? 0)) / 2;
  return {
    total: values.reduce((s, v) => s + v, 0),
    count: rows.length,
    active: rows.filter(c => isActive(c, asOf)).length,
    buyers: new Set(rows.map(c => c.buyer)).size,
    median,
    min: values[0] ?? 0,
    max: values[values.length - 1] ?? 0,
    frameworkShare: rows.length ? Math.round(rows.filter(c => c.route === 'Framework call-off').length / rows.length * 100) : 0,
  };
}

export type Group = { name: string; value: number; count: number; share: number; lastAward: string; nextEnd: string | null };
/** Groups contracts by a field, largest awarded value first, with each group's share of total value. */
export function groupBy(key: 'buyer' | 'category' | 'region', rows = contracts, asOf = AS_OF): Group[] {
  const total = rows.reduce((s, c) => s + c.valueK, 0);
  const map = new Map<string, Contract[]>();
  for (const c of rows) map.set(c[key], [...(map.get(c[key]) ?? []), c]);
  return [...map.entries()].map(([name, list]) => {
    const value = list.reduce((s, c) => s + c.valueK, 0);
    const running = list.filter(c => isActive(c, asOf)).map(c => c.end).sort();
    return { name, value, count: list.length, share: total ? Math.round(value / total * 100) : 0, lastAward: list.map(c => c.awarded).sort().at(-1) ?? '', nextEnd: running[0] ?? null };
  }).sort((a, b) => b.value - a.value);
}

export function byYear(rows = contracts) {
  const map = new Map<string, number>();
  for (const c of rows) { const y = c.awarded.slice(0, 4); map.set(y, (map.get(y) ?? 0) + c.valueK); }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([year, value]) => ({ year, value }));
}

export type SectorShare = { name: string; value: number; count: number; buyers: number; share: number };
/** Awarded value by buyer sector, largest first. Sectors with no awards stay in the list at 0% so gaps are visible. */
export function bySector(rows = contracts): SectorShare[] {
  const total = rows.reduce((s, c) => s + c.valueK, 0);
  const names: string[] = [...SECTORS];
  if (rows.some(c => sectorOf(c.buyer) === 'Other')) names.push('Other');
  return names.map(name => {
    const list = rows.filter(c => sectorOf(c.buyer) === name);
    const value = list.reduce((s, c) => s + c.valueK, 0);
    return { name, value, count: list.length, buyers: new Set(list.map(c => c.buyer)).size, share: total ? Math.round(value / total * 100) : 0 };
  }).sort((a, b) => b.value - a.value);
}

export type RiskLevel = 'High' | 'Moderate-to-high' | 'Low';
export function buyerConcentration(rows = contracts, asOf = AS_OF) {
  const buyers = groupBy('buyer', rows, asOf);
  const total = rows.reduce((s, c) => s + c.valueK, 0);
  const top = buyers[0] ?? null;
  const top2 = buyers.slice(0, 2);
  const top3 = buyers.slice(0, 3);
  const top2Value = top2.reduce((s, b) => s + b.value, 0);
  const top3Value = top3.reduce((s, b) => s + b.value, 0);
  const topBuyerShare = top?.share ?? 0;
  const top2Share = total ? Math.round(top2Value / total * 100) : 0;
  const top3Share = total ? Math.round(top3Value / total * 100) : 0;
  const next2Value = top3Value - (top?.value ?? 0);
  const next2Share = Math.max(0, top3Share - topBuyerShare);
  const restValue = Math.max(0, total - top3Value);
  const restShare = Math.max(0, 100 - top3Share);
  const repeatBuyers = buyers.filter(b => b.count > 1).length;
  const repeatRate = buyers.length ? Math.round(repeatBuyers / buyers.length * 100) : 0;
  const risk: RiskLevel = topBuyerShare >= 40 || top3Share >= 75 ? 'High' : topBuyerShare >= 25 || top3Share >= 55 ? 'Moderate-to-high' : 'Low';
  return {
    buyerCount: buyers.length,
    topBuyer: top,
    top2Names: top2.map(b => b.name),
    top2Share,
    top3Count: top3.length,
    top3Value,
    top3Share,
    next2Count: Math.max(0, top3.length - 1),
    next2Value,
    next2Share,
    restCount: Math.max(0, buyers.length - 3),
    restValue,
    restShare,
    repeatBuyers,
    singleBuyers: buyers.length - repeatBuyers,
    repeatRate,
    risk,
  };
}
