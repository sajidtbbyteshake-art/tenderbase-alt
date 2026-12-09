import { describe, expect, it } from 'vitest';
import { bandOf, closesIn, inDateRange, isSmeFriendly, parseAmount, windowProgress } from '@/components/tenderbase/tender-grid-data';
import { filterTenders } from '@/components/tenderbase/construction-list-data';
import { filterLocationTenders, sectorExamplesFor } from '@/components/tenderbase/location-tenders';
import { getLocation } from '@/components/tenderbase/location-data';

describe('tender grid helpers', () => {
  it('reads sample values in thousands and millions', () => {
    expect(parseAmount('£420k')).toBe(420_000);
    expect(parseAmount('€3.1m')).toBe(3_100_000);
  });
  it('puts a value on a band edge into the higher band', () => {
    expect(bandOf(499_999)).toBe('under-500k');
    expect(bandOf(500_000)).toBe('500k-1m');
    expect(bandOf(1_000_000)).toBe('1m-5m');
    expect(bandOf(12_000_000)).toBe('over-5m');
  });
  it('tags only notices under £1m as SME friendly', () => {
    expect(isSmeFriendly(950_000)).toBe(true);
    expect(isSmeFriendly(1_000_000)).toBe(false);
  });
  it('describes the time left from the sample date', () => {
    expect(closesIn('2026-11-10', '2026-11-14')).toBe('in 4 days');
    expect(closesIn('2026-11-10', '2026-11-10')).toBe('today');
    expect(closesIn('2026-11-10', '2027-01-08')).toBe('in 2 months');
    expect(closesIn('2026-11-10', '2026-11-01')).toBe('closed');
  });
  it('measures how much of the bidding window has passed', () => {
    expect(windowProgress('2026-11-01', '2026-11-21', '2026-11-11')).toBe(50);
    expect(windowProgress('2026-11-01', '2026-11-21', '2026-12-01')).toBe(100);
  });
  it('treats both ends of a published range as included', () => {
    expect(inDateRange('2026-11-05', '2026-11-05', '2026-11-05')).toBe(true);
    expect(inDateRange('2026-11-06', '', '2026-11-05')).toBe(false);
  });
});

describe('multi-select tender filters', () => {
  it('shows notices from any ticked region', () => {
    expect(filterTenders({ regions: ['Scotland', 'Wales'] }).map((r) => r.location).sort()).toEqual(['Scotland', 'Scotland', 'Wales', 'Wales']);
  });
  it('narrows when a second kind of filter is added', () => {
    expect(filterTenders({ regions: ['Scotland'], types: ['Framework'] }).map((r) => r.title)).toEqual(['Council Property Maintenance Framework']);
  });
  it('keeps only SME-friendly notices when the switch is on', () => {
    const rows = filterTenders({ sme: true });
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((r) => r.amount < 1_000_000)).toBe(true);
  });
  it('filters location notices by value band and several sectors', () => {
    const all = sectorExamplesFor(getLocation('london')!);
    expect(filterLocationTenders(all, { sectors: ['Healthcare', 'Construction'] })).toHaveLength(4);
    expect(filterLocationTenders(all, { bands: ['over-5m'] }).map((r) => r.value)).toEqual(['£6m', '£5.5m']);
  });
});
