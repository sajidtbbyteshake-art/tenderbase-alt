import { describe, expect, it } from 'vitest';
import { buyerConcentration, bySector, byYear, contracts, endingSoon, fmtValue, groupBy, isActive, monthsUntil, sectorOf, stats } from './supplier-profile-data';

describe('supplier profile sample figures', () => {
  it('derives the headline numbers from the contract list', () => {
    const s = stats();
    expect(s.total).toBe(contracts.reduce((sum, c) => sum + c.valueK, 0));
    expect(fmtValue(s.total)).toBe('£9.3m');
    expect(s.count).toBe(10);
    expect(s.active).toBe(7);
    expect(s.buyers).toBe(8);
    expect(s.median).toBe(790);
    expect(s.frameworkShare).toBe(40);
  });

  it('treats a contract as active up to and including its end date', () => {
    const c = contracts.find(x => x.id === '48251098')!;
    expect(isActive(c, '2026-11-30')).toBe(true);
    expect(isActive(c, '2026-12-01')).toBe(false);
    expect(isActive(c, '2024-11-30')).toBe(false);
  });

  it('lists only running contracts that end within 12 months, soonest first', () => {
    const soon = endingSoon();
    expect(soon.map(c => c.id)).toEqual(['48317209', '48187350', '48298774', '48230461']);
    expect(monthsUntil('2027-02-28')).toBe(2);
    expect(endingSoon(contracts, '2030-01-01')).toEqual([]);
  });

  it('keeps buyer, category and yearly breakdowns consistent with the total', () => {
    const total = stats().total;
    for (const key of ['buyer', 'category', 'region'] as const) {
      const groups = groupBy(key);
      expect(groups.reduce((sum, g) => sum + g.value, 0)).toBe(total);
      expect(groups.reduce((sum, g) => sum + g.share, 0)).toBe(100);
    }
    expect(groupBy('buyer')[0]?.name).toBe('Reading Borough Council');
    expect(byYear().reduce((sum, y) => sum + y.value, 0)).toBe(total);
  });

  it('splits awarded value by buyer sector and keeps sectors with no awards', () => {
    const sectors = bySector();
    expect(contracts.every(c => sectorOf(c.buyer) !== 'Other')).toBe(true);
    expect(sectors.reduce((sum, x) => sum + x.value, 0)).toBe(stats().total);
    expect(sectors.reduce((sum, x) => sum + x.share, 0)).toBe(100);
    expect(sectors.slice(0, 3).map(x => [x.name, x.share, x.buyers, x.count])).toEqual([
      ['Local government', 77, 5, 7],
      ['NHS & healthcare', 17, 2, 2],
      ['Education', 6, 1, 1],
    ]);
    expect(sectors.filter(x => x.value === 0).map(x => x.name)).toEqual(['Blue light & police', 'Central government', 'Housing associations']);
  });

  it('calculates buyer concentration, repeat rate and dependency risk', () => {
    const c = buyerConcentration();
    expect(c.topBuyer?.name).toBe('Reading Borough Council');
    expect(c.topBuyer?.share).toBe(33);
    expect(c.top2Share).toBe(50);
    expect(c.top3Share).toBe(62);
    expect(c.next2Share + (c.topBuyer?.share ?? 0) + c.restShare).toBe(100);
    expect(c.repeatBuyers).toBe(2);
    expect(c.repeatRate).toBe(25);
    expect(c.singleBuyers).toBe(6);
    expect(c.risk).toBe('Moderate-to-high');
  });
});
