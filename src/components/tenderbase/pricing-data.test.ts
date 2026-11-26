import { describe, expect, it } from 'vitest';
import { pricingPlans, annualMonthlyPrice, annualSaving } from './pricing-data';
describe('Pricing rules', () => {
  it('Local allows no additional team members', () => { expect(pricingPlans[0].additionalUsers).toBe(0); });
  it('Regional Plus allows one additional team member', () => { expect(pricingPlans[1].additionalUsers).toBe(1); });
  it('UK Wide allows up to three additional team members', () => { expect(pricingPlans[2].additionalUsers).toBe(3); });
  it('UK + Ireland allows up to three additional team members', () => { expect(pricingPlans[3].additionalUsers).toBe(3); });
  it('only UK Wide is Most Popular', () => { expect(pricingPlans.filter(p => p.popular).map(p => p.name)).toEqual(['UK Wide']); });
  it('annual equivalents and savings preserve source prices', () => {
    expect(pricingPlans.map(annualMonthlyPrice)).toEqual([18.75,24.75,31.5,41.25]);
    expect(pricingPlans.map(annualSaving)).toEqual([75,99,126,165]);
  });
});