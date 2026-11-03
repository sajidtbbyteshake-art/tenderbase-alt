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
  it('keeps the yearly saving at 25 percent', () => {
    expect(page.pricing.copy).toContain('Yearly plans save 25%.');
  });
  it('keeps the trial at 14 days', () => {
    expect(page.hero.assurances).toContain('14-day free trial');
  });
  it('keeps document requests at ten pounds for five requests', () => {
    const paidServices = page.faq.items.find(item => item.title === 'What do the paid services cost?');
    expect(paidServices?.copy).toContain('from £10 a month for five requests');
  });
});

it('keeps team task allocation on Regional Plus and above', () => {
  expect(content.bidManagers.features.items[2]?.copy).toContain('On Regional Plus and above');
});
it('keeps competitor tracking on the two wider plans', () => {
  expect(content.salesDevelopment.features.items[2]?.copy).toContain('included on UK Wide and UK + Ireland plans');
});