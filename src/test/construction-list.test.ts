import { describe, expect, it } from 'vitest';
import { constructionTrades, filterTenders, pageSize, ukRegions } from '@/components/tenderbase/construction-list-data';

describe('Construction tender list', () => {
  it('supports all nine English regions and the other three UK nations', () => {
    expect(ukRegions).toEqual(['North East', 'North West', 'Yorkshire and the Humber', 'East Midlands', 'West Midlands', 'East of England', 'London', 'South East', 'South West', 'Scotland', 'Wales', 'Northern Ireland']);
    for (const region of ukRegions) expect(filterTenders({ region }).length).toBeGreaterThan(0);
  });
  it('filters Scotland separately from England', () => {
    expect(filterTenders({ nation: 'Scotland' }).map(row => row.location)).toEqual(['Scotland', 'Scotland']);
  });
  it('excludes Irish notices when filtering the UK', () => {
    expect(filterTenders({ nation: 'UK' })).toHaveLength(17);
    expect(filterTenders({ nation: 'Ireland' })).toHaveLength(1);
  });
  it('combines trade search and location', () => {
    expect(filterTenders({ query: 'drainage', region: 'North West' }).map(row => row.title)).toEqual(['Public Buildings Groundworks & Drainage']);
  });
  it('provides more tenders than fit on one page', () => {
    expect(filterTenders({}).length).toBe(18);
    expect(pageSize).toBe(6);
    expect(filterTenders({}).slice(pageSize, pageSize * 2)).toHaveLength(6);
  });
  it('orders closing dates chronologically', () => {
    const rows = filterTenders({ sort: 'closing' });
    expect(rows[0]?.date).toBe('2026-11-14');
    expect(rows.at(-1)?.date).toBe('2027-01-08');
  });
  it('gives every construction trade at least one tender and filters by trade', () => {
    for (const trade of constructionTrades) expect(filterTenders({ trade }).length).toBeGreaterThan(0);
    expect(filterTenders({ trade: 'Roofing' }).map(row => row.title)).toEqual(['Community Centre Roof Replacement']);
    expect(filterTenders({ trade: 'Civil engineering', nation: 'Wales' }).map(row => row.title)).toEqual(['Coastal Flood Defence Improvements']);
  });
});

import { filterTenders as ft } from '@/components/tenderbase/construction-list-data';
import { test as t2, expect as e2 } from 'vitest';
t2('DPS filter returns only DPS notices', () => {
  const rows = ft({ type: 'DPS' });
  e2(rows.length).toBe(2);
  e2(rows.every(r => r.type === 'DPS')).toBe(true);
});
