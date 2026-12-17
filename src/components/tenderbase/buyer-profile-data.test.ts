import { describe, expect, it } from 'vitest';
import { categories, categorySpend, totalAwardedSpend } from './buyer-profile-data';

describe('buyer CPV sample breakdown', () => {
  it('accounts for all awarded spend across distinct CPV codes', () => {
    expect(categories.reduce((sum, category) => sum + category.share, 0)).toBe(100);
    expect(new Set(categories.map(category => category.cpv)).size).toBe(categories.length);
  });
  it('derives pound amounts from existing shares without changing the total', () => {
    expect(categorySpend(28)).toBe(4_872_000);
    expect(categories.reduce((sum, category) => sum + categorySpend(category.share), 0)).toBe(totalAwardedSpend);
  });
});