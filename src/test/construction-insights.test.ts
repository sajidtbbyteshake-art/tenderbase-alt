import { describe, expect, it } from 'vitest';
import { formatGBP, marketSnapshot, topBuyers } from '@/components/tenderbase/construction-insights';

const rows = [
  { amount: 400_000, sme: true, date: '2026-11-14', buyer: 'A Council', location: 'London' },
  { amount: 600_000, sme: true, date: '2026-12-20', buyer: 'B Council', location: 'Wales' },
  { amount: 2_000_000, sme: false, date: '2026-11-24', buyer: 'A Council', location: 'London' },
  { amount: 3_000_000, sme: false, date: '2026-11-01', buyer: 'C Trust', location: 'Scotland' },
];

describe('construction market snapshot', () => {
  it('totals, averages and SME share follow the listed notices', () => {
    const s = marketSnapshot(rows, '2026-11-10');
    expect(s).toMatchObject({ count: 4, total: 6_000_000, average: 1_500_000, sme: 2, smeShare: 50 });
  });
  it('counts only notices closing in the next 14 days', () => {
    expect(marketSnapshot(rows, '2026-11-10').closingSoon).toBe(2);
  });
  it('stays at zero when filters leave nothing', () => {
    expect(marketSnapshot([], '2026-11-10')).toMatchObject({ count: 0, average: 0, smeShare: 0 });
  });
  it('ranks buyers by combined value', () => {
    expect(topBuyers(rows, 2)).toEqual([
      { buyer: 'C Trust', location: 'Scotland', notices: 1, value: 3_000_000 },
      { buyer: 'A Council', location: 'London', notices: 2, value: 2_400_000 },
    ]);
  });
  it('formats short money labels', () => {
    expect([formatGBP(4_500_000), formatGBP(2_000_000), formatGBP(760_000)]).toEqual(['£4.5m', '£2m', '£760k']);
  });
});
