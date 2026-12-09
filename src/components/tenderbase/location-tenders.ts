// Illustrative multi-sector example notices for location pages (not live procurement data).
import type { LocationPlace } from './location-data';
import { portalsFor } from './location-content';
import { addDays, bandOf, inDateRange, isSmeFriendly, parseAmount } from './tender-grid-data';

/** Sample date the example countdowns are measured from; these notices are illustrative, not live. */
export const locationAsOf = '2026-11-24';

export const locationSectors = ['IT & Digital', 'Healthcare', 'Construction', 'Facilities Management', 'Professional Services'] as const;
export type LocationSector = (typeof locationSectors)[number];
export type LocationTender = { id: string; title: string; buyer: string; value: string; deadline: string; type: string; sector: LocationSector; portal: string; location: string; date: string; published: string; amount: number; sme: boolean };

const templates: [LocationSector, string, 'council' | 'health' | 'gov' | 'edu', string, string][] = [
  ['IT & Digital', 'Cloud hosting and migration services', 'council', '£1.2m', 'Tender'],
  ['IT & Digital', 'Cyber security monitoring framework', 'gov', '£3.5m', 'Framework'],
  ['Healthcare', 'Diagnostic imaging equipment and maintenance', 'health', '£2.4m', 'Tender'],
  ['Healthcare', 'Domiciliary care services', 'council', '£6m', 'DPS'],
  ['Construction', 'School decarbonisation works', 'edu', '£1.8m', 'Tender'],
  ['Construction', 'Civic estate refurbishment programme', 'council', '£4.2m', 'PIN'],
  ['Facilities Management', 'Integrated hard and soft FM services', 'health', '£5.5m', 'Framework'],
  ['Facilities Management', 'Security guarding and reception services', 'council', '£780k', 'Tender'],
  ['Professional Services', 'Legal advisory services', 'gov', '£950k', 'Framework'],
  ['Professional Services', 'External audit and assurance', 'edu', '£420k', 'Tender'],
];

const buyers: Record<string, Record<'council' | 'health' | 'gov' | 'edu', string>> = {
  'united-kingdom': { council: 'Local Government Association', health: 'NHS England', gov: 'Crown Commercial Service', edu: 'Department for Education' },
  england: { council: 'Birmingham City Council', health: 'NHS England', gov: 'Crown Commercial Service', edu: 'University of Leeds' },
  scotland: { council: 'City of Edinburgh Council', health: 'NHS Greater Glasgow and Clyde', gov: 'Scottish Government', edu: 'University of Glasgow' },
  wales: { council: 'Cardiff Council', health: 'Cardiff and Vale University Health Board', gov: 'Welsh Government', edu: 'Swansea University' },
  'northern-ireland': { council: 'Belfast City Council', health: 'Belfast Health and Social Care Trust', gov: 'Department of Finance NI', edu: 'Queen’s University Belfast' },
  london: { council: 'London Borough of Camden', health: 'Guy’s and St Thomas’ NHS Foundation Trust', gov: 'Transport for London', edu: 'University College London' },
  'south-east': { council: 'Kent County Council', health: 'Oxford University Hospitals NHS Trust', gov: 'Surrey Police', edu: 'University of Southampton' },
  'south-west': { council: 'Bristol City Council', health: 'Royal Devon University Healthcare NHS Trust', gov: 'Devon and Cornwall Police', edu: 'University of Exeter' },
  'east-of-england': { council: 'Norfolk County Council', health: 'Cambridge University Hospitals NHS Trust', gov: 'Essex Police', edu: 'University of East Anglia' },
  'east-midlands': { council: 'Nottingham City Council', health: 'University Hospitals of Leicester NHS Trust', gov: 'Derbyshire Constabulary', edu: 'University of Nottingham' },
  'west-midlands': { council: 'Birmingham City Council', health: 'University Hospitals Birmingham NHS Trust', gov: 'West Midlands Combined Authority', edu: 'University of Warwick' },
  'yorkshire-and-the-humber': { council: 'Leeds City Council', health: 'Sheffield Teaching Hospitals NHS Trust', gov: 'West Yorkshire Combined Authority', edu: 'University of York' },
  'north-west': { council: 'Manchester City Council', health: 'Northern Care Alliance NHS Group', gov: 'Liverpool City Region Combined Authority', edu: 'University of Manchester' },
  'north-east': { council: 'Newcastle City Council', health: 'Newcastle upon Tyne Hospitals NHS Trust', gov: 'North East Combined Authority', edu: 'Durham University' },
};

const deadlines = ['04 Dec 2026', '09 Dec 2026', '12 Dec 2026', '16 Dec 2026', '19 Dec 2026', '07 Jan 2027', '12 Jan 2027', '15 Jan 2027', '21 Jan 2027', '28 Jan 2027'];

function portalOf(place: LocationPlace, value: string) {
  const p = portalsFor(place);
  if (p.startsWith('Find a Tender')) return value.endsWith('k') ? 'Contracts Finder' : 'Find a Tender';
  return p;
}

export function sectorExamplesFor(place: LocationPlace): LocationTender[] {
  const b = buyers[place.slug] ?? buyers['england']!;
  return templates.map(([sector, title, kind, value, type], i) => ({
    id: `${place.slug}-${i}`, title: `${place.name} ${title.charAt(0).toLowerCase()}${title.slice(1)}`.replace(/^(\S+( \S+)*?) /, (m) => m),
    buyer: b[kind], value, type, sector, deadline: deadlines[i] ?? '28 Jan 2027', portal: portalOf(place, value), location: place.name,
  })).map((t, i) => {
    const date = new Date(Date.parse(`${t.deadline} 12:00 UTC`)).toISOString().slice(0, 10);
    const amount = parseAmount(t.value);
    return { ...t, title: t.title.charAt(0).toUpperCase() + t.title.slice(1), date, published: addDays(locationAsOf, -(3 + ((i * 4) % 25))), amount, sme: isSmeFriendly(amount) };
  });
}

export function filterBySector(rows: LocationTender[], sector: 'All' | LocationSector) {
  return sector === 'All' ? rows : rows.filter((r) => r.sector === sector);
}

export const locationNoticeTypes = ['Tender', 'Framework', 'DPS', 'PIN'] as const;
export const locationPageSize = 6;

// Deterministic dummy volume stats per location + sector (placeholder until live data).
export function locationStats(slug: string, sector: 'All' | LocationSector) {
  const key = `${slug}:${sector}`;
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return { total: 240 + (h % 2200), recent: 6 + (h % 40) };
}
export type LocationFilter = { query?: string; sector?: string; type?: string; buyer?: string; sort?: string; sectors?: string[]; types?: string[]; buyers?: string[]; bands?: string[]; sme?: boolean; from?: string; to?: string };
const anyOf = (list: string[] | undefined, value: string) => !list?.length || list.includes(value);
function parseValue(v: string) { const n = parseFloat(v.replace(/[£,]/g, '')); return v.endsWith('m') ? n * 1e6 : v.endsWith('k') ? n * 1e3 : n; }
export function filterLocationTenders(rows: LocationTender[], f: LocationFilter) {
  const q = (f.query ?? '').trim().toLowerCase();
  const out = rows.filter((r) => (!f.sector || f.sector === 'All' || r.sector === f.sector)
    && (!f.type || f.type === 'All' || r.type === f.type)
    && (!f.buyer || f.buyer === 'All' || r.buyer === f.buyer)
    && anyOf(f.sectors, r.sector) && anyOf(f.types, r.type) && anyOf(f.buyers, r.buyer) && anyOf(f.bands, bandOf(r.amount)) && (!f.sme || r.sme) && inDateRange(r.published, f.from, f.to)
    && (!q || `${r.title} ${r.buyer} ${r.sector}`.toLowerCase().includes(q)));
  if (f.sort === 'closing') return [...out].sort((a, b) => a.date.localeCompare(b.date));
  if (f.sort === 'value') return [...out].sort((a, b) => parseValue(b.value) - parseValue(a.value));
  return out;
}
