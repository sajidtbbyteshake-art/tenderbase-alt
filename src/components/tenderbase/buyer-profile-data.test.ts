import { describe, expect, it } from 'vitest';
import { categories } from './buyer-profile-data';

describe('buyer CPV sample breakdown', () => {
  it('accounts for all awarded spend across distinct CPV codes', () => {
    expect(categories.reduce((sum, category) => sum + category.share, 0)).toBe(100);
    expect(new Set(categories.map(category => category.cpv)).size).toBe(categories.length);
  });
});