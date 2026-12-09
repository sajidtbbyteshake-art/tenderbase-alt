import content from './construction-content.json';
import { addDays, bandOf, inDateRange, isSmeFriendly, parseAmount } from './tender-grid-data';

/** Sample date the example countdowns are measured from; these notices are illustrative, not live. */
export const constructionAsOf = '2026-11-10';


export const ukRegions = ['North East', 'North West', 'Yorkshire and the Humber', 'East Midlands', 'West Midlands', 'East of England', 'London', 'South East', 'South West', 'Scotland', 'Wales', 'Northern Ireland'];
export const pageSize = 6;
export const constructionTrades = ['Building construction', 'Repairs & maintenance', 'Civil engineering', 'Mechanical & electrical', 'Roofing', 'Refurbishment & fit-out', 'Groundworks'];
const tradeByIndex = ['Building construction', 'Civil engineering', 'Mechanical & electrical', 'Refurbishment & fit-out', 'Roofing', 'Groundworks', 'Repairs & maintenance', 'Civil engineering', 'Refurbishment & fit-out', 'Repairs & maintenance', 'Mechanical & electrical', 'Refurbishment & fit-out', 'Refurbishment & fit-out', 'Repairs & maintenance', 'Civil engineering', 'Groundworks'];
export type TenderExample = { id: string; title: string; buyer: string; value: string; deadline: string; date: string; location: string; nation: string; type: string; description: string; status: string; trade: string; published: string; amount: number; sme: boolean };
const originalLocations = ['Yorkshire and the Humber', 'South West', 'Wales', 'Ireland'];
const originalDescriptions = ['Extension and refurbishment of an existing primary school, including associated building services and external works.', 'Road resurfacing, drainage improvements and associated civil engineering works.', 'Mechanical and electrical upgrades to an existing hospital ward.', 'Energy-efficiency upgrades to social housing properties under a multi-lot framework.'];
export const tenderExamples: TenderExample[] = content.latest.rows.map((row, i) => ({ ...row, id: `CT-${1001 + i}`, location: originalLocations[i] ?? 'London', nation: i === 2 ? 'Wales' : i === 3 ? 'Ireland' : 'England', date: ['2026-11-14', '2026-11-21', '2026-11-28', '2026-12-02'][i] ?? '2026-12-02', type: i === 3 ? 'Framework' : 'Tender', description: originalDescriptions[i] ?? '', trade: tradeByIndex[i] ?? 'Building construction', published: '', amount: 0, sme: false }));
const additional: [string, string, string, string, string, string, string][] = [
  ['Community Centre Roof Replacement', 'Newcastle City Council', '£420k', 'North East', 'England', '2026-11-18', 'Tender'],
  ['Public Buildings Groundworks & Drainage', 'Manchester City Council', '£760k', 'North West', 'England', '2026-11-23', 'Tender'],
  ['School Building Maintenance Framework', 'Nottingham City Council', '£4.5m', 'East Midlands', 'England', '2026-12-04', 'Framework'],
  ['Bridge Repairs & Structural Improvements', 'Birmingham City Council', '£1.8m', 'West Midlands', 'England', '2026-11-26', 'Tender'],
  ['Library Refurbishment & Accessibility Works', 'Norfolk County Council', '£580k', 'East of England', 'England', '2026-12-07', 'Tender'],
  ['Social Housing Fire Safety Improvements', 'London Borough of Camden', '£2.2m', 'London', 'England', '2026-11-30', 'Tender'],
  ['Public Estate Electrical Upgrade', 'Surrey County Council', '£950k', 'South East', 'England', '2026-12-09', 'Tender'],
  ['Civic Building Energy Retrofit', 'City of Edinburgh Council', '£1.6m', 'Scotland', 'Scotland', '2026-12-11', 'Tender'],
  ['Community Facilities Refurbishment', 'Belfast City Council', '£680k', 'Northern Ireland', 'Northern Ireland', '2026-12-14', 'Tender'],
  ['Council Property Maintenance Framework', 'Glasgow City Council', '£3.8m', 'Scotland', 'Scotland', '2026-12-16', 'Framework'],
  ['Coastal Flood Defence Improvements', 'Swansea Council', '£2.7m', 'Wales', 'Wales', '2026-12-18', 'Tender'],
  ['School Playground & External Works', 'Lancashire County Council', '£340k', 'North West', 'England', '2026-12-21', 'Tender'],
  ['Minor Building Works Dynamic Purchasing System', 'Leeds City Council', '£6m', 'Yorkshire and the Humber', 'England', '2026-12-23', 'DPS'],
  ['Highways & Civil Works DPS', 'Kent County Council', '£12m', 'South East', 'England', '2027-01-08', 'DPS'],
];
additional.forEach(([title, buyer, value, location, nation, date, type], i) => tenderExamples.push({ id: `CT-${1005 + i}`, title, buyer, value, location, nation, date, deadline: new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }), type, status: 'Open', description: `${type} notice: ${title.toLowerCase()}. Full scope, requirements and closing details are available in the tender documents.`, trade: tradeByIndex[i + 4] ?? 'Building construction', published: '', amount: 0, sme: false }));

// Position-based lead times keep the example publication dates stable between renders.
tenderExamples.forEach((row, i) => { row.amount = parseAmount(row.value); row.sme = isSmeFriendly(row.amount); row.published = addDays(constructionAsOf, -(2 + ((i * 5) % 27))); });

export type TenderFilter = { query?: string; nation?: string; region?: string; type?: string; trade?: string; sort?: string; regions?: string[]; trades?: string[]; types?: string[]; bands?: string[]; sme?: boolean; from?: string; to?: string };
const anyOf = (list: string[] | undefined, value: string) => !list?.length || list.includes(value);
export function filterTenders({ query = '', nation = 'All', region = 'All', type = 'All', trade = 'All', sort = 'default', regions, trades, types, bands, sme, from, to }: TenderFilter) {
  const needle = query.trim().toLowerCase();
  const rows = tenderExamples.filter(row => (nation === 'All' || row.nation === nation || (nation === 'UK' && row.nation !== 'Ireland')) && (region === 'All' || row.location === region) && (type === 'All' || row.type === type) && (trade === 'All' || row.trade === trade)
    && anyOf(regions, row.location) && anyOf(trades, row.trade) && anyOf(types, row.type) && anyOf(bands, bandOf(row.amount)) && (!sme || row.sme) && inDateRange(row.published, from, to)
    && (!needle || `${row.title} ${row.buyer} ${row.location} ${row.trade}`.toLowerCase().includes(needle)));
  return sort === 'closing' ? rows.sort((a, b) => a.date.localeCompare(b.date)) : rows;
}
export function countBy(key: 'trade' | 'location' | 'type') {
  const counts = new Map<string, number>();
  for (const row of tenderExamples) counts.set(row[key], (counts.get(row[key]) ?? 0) + 1);
  return counts;
}

export const noticeTypes = ['Tender', 'Framework', 'DPS'];

/** Regions offered as filters: the twelve UK areas plus Ireland, which has its own example notice. */
export const filterRegions = [...ukRegions, 'Ireland'];
