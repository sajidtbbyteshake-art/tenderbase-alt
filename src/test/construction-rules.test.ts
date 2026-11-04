import { describe, expect, it } from 'vitest';
import content from '@/components/tenderbase/construction-content.json';

describe('Supplied construction plan rules', () => {
  it('retains the 14-day trial', () => expect(content.hero.assurances).toContain('14-day free trial'));
  it('requires no payment today', () => expect(content.hero.assurances).toContain('No payment today'));
  it('starts at £25 monthly plus VAT', () => expect(content.hero.assurances).toContain('Plans from £25 a month plus VAT'));
  it('limits Local coverage to three regions', () => expect(content.faq.items[1]?.copy).toContain('Local plan includes up to three'));
  it('covers public sector only', () => expect(content.faq.items[2]?.copy).toBe('No. Tenderbase covers public sector tenders in the UK and Ireland.'));
  it('places Irish coverage on UK + Ireland', () => expect(content.faq.items[7]?.copy).toContain('Yes, on the UK + Ireland plan.'));
  it('includes PIN and pipeline alerts on every plan', () => expect(content.early.items[0]?.copy).toContain('PIN and pipeline alerts on every plan'));
  it('includes DPS and framework pipeline tenders on every plan', () => expect(content.early.items[1]?.copy).toContain('Every plan includes access to DPS and framework pipeline tenders.'));
  it('includes a CPV guide on every plan', () => expect(content.faq.items[3]?.copy).toContain('Every plan includes a CPV guide.'));
  it('quotes paid bid support separately', () => expect(content.features.items[5]?.copy).toContain('paid services, quoted separately'));
  it('retains regional and wider competitor coverage', () => expect(content.features.items[4]?.copy).toContain('your regions on regional plans, and the whole UK or UK and Ireland on wider plans'));
});