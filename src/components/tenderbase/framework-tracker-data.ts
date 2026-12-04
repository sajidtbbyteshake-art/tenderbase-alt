export type Arrangement = {
  id: string; title: string; buyer: string; region: string; category: string;
  kind: 'Framework' | 'DPS'; start: string; expiry: string;
  renewal?: string; applications: 'Open' | 'Closed' | 'Not applicable';
  suppliers: number; match: boolean;
  supplier?: string; value?: string;
  dps?: DpsInfo;
};
export type DpsStatus = 'open' | 'review' | 'paused' | 'closed';
export type DpsInfo = { status: DpsStatus; lots: string[]; cutoffs: string[]; callOffs: string[]; reviewDays: string; criteria: string[] };
export const demoToday = '2026-12-02';
export const arrangements: Arrangement[] = [
  { id: '10028471', title: 'Electrical repairs & planned maintenance', buyer: 'Northshire Council', region: 'North West', category: 'Construction', kind: 'Framework', start: '2024-02-01', expiry: '2027-02-28', renewal: '2027-04-01', applications: 'Not applicable', suppliers: 8, match: true },
  { id: '10028472', title: 'Digital services & cloud infrastructure', buyer: 'Civic Procurement Partnership', region: 'UK Wide', category: 'IT & Digital', kind: 'Framework', start: '2025-06-01', expiry: '2027-06-30', renewal: '2027-09-01', applications: 'Not applicable', suppliers: 24, match: true },
  { id: '10028473', title: 'Fire safety inspections & compliance', buyer: 'Westmere Housing Group', region: 'London', category: 'Facilities', kind: 'Framework', start: '2023-01-01', expiry: '2027-01-31', applications: 'Not applicable', suppliers: 5, match: true },
  { id: '10028474', title: 'Community care & supported living', buyer: 'Eastborough Care Partnership', region: 'Scotland', category: 'Healthcare', kind: 'Framework', start: '2025-03-01', expiry: '2028-03-31', renewal: '2028-05-01', applications: 'Not applicable', suppliers: 16, match: false },
  { id: '10028475', title: 'Estate cleaning & grounds maintenance', buyer: 'Southvale Borough Council', region: 'Wales', category: 'Facilities', kind: 'Framework', start: '2024-10-01', expiry: '2027-10-31', renewal: '2028-01-01', applications: 'Not applicable', suppliers: 11, match: true },
  { id: '10028476', title: 'Professional consultancy services', buyer: 'Northern Public Services Alliance', region: 'North West', category: 'Consultancy', kind: 'Framework', start: '2025-01-01', expiry: '2028-12-31', applications: 'Not applicable', suppliers: 32, match: false },
  { id: '10028477', title: 'Building works & property improvements', buyer: 'Northshire Council', region: 'North West', category: 'Construction', kind: 'DPS', start: '2024-04-01', expiry: '2028-03-31', applications: 'Open', suppliers: 42, match: true, dps: { status: 'open', lots: ['Lot 1: Minor works', 'Lot 2: Roofing', 'Lot 3: Electrical'], cutoffs: ['2026-12-18', '2027-01-29', '2027-03-26'], callOffs: ['2026-06-12', '2026-08-03', '2026-09-21', '2026-11-04'], reviewDays: '10 working days', criteria: ['Selection questionnaire', 'Public liability insurance £5m', 'Constructionline Gold or equivalent'] } },
  { id: '10028478', title: 'Specialist transport services', buyer: 'Eastborough Transport Partnership', region: 'UK Wide', category: 'Transport', kind: 'DPS', start: '2023-06-01', expiry: '2027-06-30', applications: 'Open', suppliers: 28, match: false, dps: { status: 'review', lots: ['Lot 1: Home to school', 'Lot 2: Patient transport'], cutoffs: ['2026-12-11', '2027-03-12'], callOffs: ['2026-03-02', '2026-07-15', '2026-10-28'], reviewDays: '15 working days', criteria: ['Selection questionnaire', 'Operator licence', 'Enhanced DBS checks for drivers'] } },
  { id: '10028479', title: 'Technology & digital consultancy', buyer: 'Civic Procurement Partnership', region: 'UK Wide', category: 'IT & Digital', kind: 'DPS', start: '2025-01-01', expiry: '2029-12-31', applications: 'Open', suppliers: 65, match: true, dps: { status: 'open', lots: ['Lot 1: Cyber security', 'Lot 2: Cloud', 'Lot 3: Data & AI', 'Lot 4: User research'], cutoffs: ['2027-01-08', '2027-02-05', '2027-03-05'], callOffs: ['2026-01-20', '2026-04-14', '2026-06-30', '2026-09-09', '2026-11-18'], reviewDays: '10 working days', criteria: ['Selection questionnaire', 'Cyber Essentials Plus', 'Professional indemnity insurance £2m'] } },
  { id: '10028480', title: 'Adult social care placements', buyer: 'Westmere Care Commission', region: 'London', category: 'Healthcare', kind: 'DPS', start: '2022-02-01', expiry: '2027-02-28', applications: 'Closed', suppliers: 18, match: false, dps: { status: 'paused', lots: ['Lot 1: Residential care', 'Lot 2: Nursing care'], cutoffs: [], callOffs: ['2026-02-17', '2026-05-26'], reviewDays: 'Paused for review', criteria: ['Selection questionnaire', 'CQC registration', 'Safeguarding policy'] } },
];
export const monthIndex = (value: string) => { const d = new Date(`${value}T00:00:00Z`); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
export const monthDate = (index: number) => new Date(Date.UTC(Math.floor(index / 12), index % 12, 1));
export const dateLabel = (value: string) => new Date(`${value}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export function expiringSoon(row: Arrangement) {
  const days = (Date.parse(row.expiry) - Date.parse(demoToday)) / 86400000;
  return days >= 0 && days <= 90;
}
export function filterArrangements(rows: Arrangement[], filters: { kind: Arrangement['kind']; query: string; region: string; category: string; quick: string; saved: string[]; alerts: string[] }) {
  const q = filters.query.toLowerCase().trim();
  return rows.filter(r => r.kind === filters.kind && (!q || `${r.title} ${r.buyer} ${r.id}`.toLowerCase().includes(q))
    && (!filters.region || r.region === filters.region) && (!filters.category || r.category === filters.category)
    && (filters.quick !== 'Matching my profile' || r.match)
    && (filters.quick !== 'Saved' || filters.saved.includes(r.id))
    && (filters.quick !== 'Expiring soon' || expiringSoon(r))
    && (filters.quick !== 'Notifications enabled' || filters.alerts.includes(r.id))
    && (filters.quick !== 'Applications open' || r.applications === 'Open'));
}
export function visibleBar(start: string, end: string, firstMonth: number, months: number) {
  const left = Math.max(monthIndex(start), firstMonth);
  const right = Math.min(monthIndex(end) + 1, firstMonth + months);
  return right > left ? { gridColumn: `${left - firstMonth + 1} / ${right - firstMonth + 1}` } : null;
}
export type BarStatus = 'active' | 'approaching' | 'expiring' | 'expired';
/** Colour meaning: expired, expiring within 90 days, renewal approaching within 180 days, otherwise active. */
export function barStatus(row: Arrangement, today = demoToday): BarStatus {
  const days = (Date.parse(row.expiry) - Date.parse(today)) / 86400000;
  if (days < 0) return 'expired';
  if (days <= 90) return 'expiring';
  if (days <= 180) return 'approaching';
  return 'active';
}
export const statusLabel: Record<BarStatus, string> = { active: 'Active', approaching: 'Renewal approaching', expiring: 'Expiring soon', expired: 'Expired' };
export const dpsStatusLabel: Record<DpsStatus, string> = { open: 'Open to join', review: 'Batch review soon', paused: 'Paused', closed: 'Closed' };
/** A DPS is joinable while open or awaiting its next batch review; paused or closed systems are not. */
export const dpsStatus = (row: Arrangement): DpsStatus => row.dps?.status ?? (row.applications === 'Open' ? 'open' : 'closed');
export const canJoin = (row: Arrangement) => ['open', 'review'].includes(dpsStatus(row));
export const nextCutoff = (row: Arrangement, today = demoToday) => row.dps?.cutoffs.find(d => d >= today);
/** Call-offs published in the 12 months up to today. */
export function recentCallOffs(row: Arrangement, today = demoToday) {
  const from = new Date(`${today}T00:00:00Z`); from.setUTCFullYear(from.getUTCFullYear() - 1);
  const f = from.toISOString().slice(0, 10);
  return (row.dps?.callOffs ?? []).filter(d => d > f && d <= today);
}
/** Position of a date inside the visible timeline, as a percentage, or null when outside it. */
export function datePct(value: string, firstMonth: number, months: number) {
  const d = new Date(`${value}T00:00:00Z`);
  const pos = monthIndex(value) - firstMonth + (d.getUTCDate() - 1) / 31;
  return pos < 0 || pos >= months ? null : (pos / months) * 100;
}
