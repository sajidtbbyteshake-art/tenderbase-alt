import { describe, expect, it } from 'vitest';
import content from '@/components/tenderbase/solution-content.json';

describe.each(Object.values(content))('$title plan rules', (page) => {
  it('keeps the four supplied monthly prices', () => {
    expect(page.pricing.plans.map(p => p.price)).toEqual(['£25', '£33', '£42', '£55']);
  });
  it('keeps Local limited to three regions and no extra users', () => {
    expect(page.pricing.plans[0]?.copy).toContain('Up to 3 regions. No extra user accounts.');
  });
  it('keeps Regional Plus limited to five regions and one extra user', () => {
    expect(page.pricing.plans[1]?.copy).toContain('Up to 5 regions. One extra user');
  });
  it('keeps both national plans at three extra users', () => {
    expect(page.pricing.plans[2]?.copy).toContain('Three extra users');
    expect(page.pricing.plans[3]?.copy).toContain('Three extra users');
  });
});