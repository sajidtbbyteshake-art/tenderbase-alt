import { describe, expect, it } from 'vitest';
import { type Arrangement, arrangements, barStatus, canJoin, datePct, nextCutoff, recentCallOffs, expiringSoon, filterArrangements, monthIndex, visibleBar } from './framework-tracker-data';
const filters = { kind: 'Framework' as const, query: '', region: '', category: '', quick: 'All', saved: [] as string[], alerts: [] as string[] };
describe('sample arrangement tracker', () => {
  it('keeps framework and DPS rows separate', () => {
    expect(filterArrangements(arrangements, filters)).toHaveLength(6);
    expect(filterArrangements(arrangements, { ...filters, kind: 'DPS' })).toHaveLength(4);
  });
  it('combines search with region and profile matching', () => {
    expect(filterArrangements(arrangements, { ...filters, query: 'Electrical', region: 'North West', quick: 'Matching my profile' }).map(r => r.id)).toEqual(['10028471']);
    expect(filterArrangements(arrangements, { ...filters, query: 'Electrical', region: 'London' })).toHaveLength(0);
  });
  it('uses saved and notification selections independently', () => {
    expect(filterArrangements(arrangements, { ...filters, quick: 'Saved', saved: ['10028473'] }).map(r => r.id)).toEqual(['10028473']);
    expect(filterArrangements(arrangements, { ...filters, quick: 'Notifications enabled', alerts: ['10028472'] }).map(r => r.id)).toEqual(['10028472']);
  });
  it('shows only open DPS applications', () => {
    expect(filterArrangements(arrangements, { ...filters, kind: 'DPS', quick: 'Applications open' }).map(r => r.id)).toEqual(['10028477', '10028478', '10028479']);
  });
  it('uses a 90-day expiry window without assuming a renewal exists', () => {
    const row = arrangements.find(r => r.id === '10028473');
    if (!row) throw new Error('Missing fixture');
    expect(expiringSoon(row)).toBe(true);
    expect(row.renewal).toBeUndefined();
    expect(filterArrangements(arrangements, { ...filters, quick: 'Expiring soon' }).map(r => r.id)).toEqual(['10028471', '10028473']);
  });
  it('clips bars to the selected month window and omits out-of-window periods', () => {
    const start = monthIndex('2026-12-01');
    expect(visibleBar('2024-01-01', '2027-02-28', start, 12)).toEqual({ gridColumn: '1 / 4' });
    expect(visibleBar('2028-01-01', '2028-03-31', start, 12)).toBeNull();
  });
});
describe('barStatus', () => {
  const base = arrangements[0]!;
  it('maps expiry distance to colour status', () => {
    expect(barStatus({ ...base, expiry: '2026-11-01' })).toBe('expired');
    expect(barStatus({ ...base, expiry: '2027-02-01' })).toBe('expiring');
    expect(barStatus({ ...base, expiry: '2027-05-01' })).toBe('approaching');
    expect(barStatus({ ...base, expiry: '2028-01-01' })).toBe('active');
  });
  it('describes DPS joining, cut-offs and call-off activity', () => {
    const dps = arrangements.filter(r => r.kind === 'DPS') as [Arrangement, Arrangement, Arrangement, Arrangement];
    expect(dps.filter(canJoin).map(r => r.id)).toEqual(['10028477', '10028478', '10028479']);
    expect(nextCutoff(dps[0])).toBe('2026-12-18');
    expect(nextCutoff(dps[3])).toBeUndefined();
    expect(recentCallOffs(dps[1], '2026-12-02')).toEqual(['2026-03-02', '2026-07-15', '2026-10-28']);
    expect(recentCallOffs(dps[2], '2026-12-02')).toHaveLength(5);
    expect(datePct('2027-01-01', monthIndex('2027-01-01'), 12)).toBe(0);
    expect(datePct('2025-01-01', monthIndex('2027-01-01'), 12)).toBeNull();
  });
});
