import { describe, expect, it } from 'vitest';
import { annualisedValue, deadlinePosition } from './tender-story-data';
describe('annualised tender value', () => {
  it('calculates the supplied £20m over 84 months example', () => {
    expect(annualisedValue(20_000_000, 84)).toBe(2_857_143);
  });
  it('does not fabricate a value when duration or total is missing', () => {
    expect(annualisedValue(1_000_000, null)).toBeNull();
    expect(annualisedValue(null, 84)).toBeNull();
    expect(annualisedValue(1_000_000, 0)).toBeNull();
  });
});
describe('notice review marker', () => {
  it('positions a review date within the bidding window', () => {
    expect(deadlinePosition('2026-12-04', '2027-01-11', '2026-12-18')).toEqual({ progress: 14 / 38 * 100, daysRemaining: 24 });
  });
  it('shows a passed deadline without a negative progress bar', () => {
    expect(deadlinePosition('2026-11-02', '2026-11-30', '2026-12-19')).toEqual({ progress: 100, daysRemaining: -19 });
  });
});
