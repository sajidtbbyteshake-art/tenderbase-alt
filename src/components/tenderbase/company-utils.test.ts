import { describe, expect, it } from 'vitest';
import { enquiryEmail, searchFaq } from './company-utils';

describe('FAQ discovery', () => {
  it('filters across both question and answer, ignoring case and spacing', () => {
    const groups = searchFaq('  CPV   plain  ', -1);
    expect(groups.flatMap(group => group.items).length).toBeGreaterThan(0);
    for (const item of groups.flatMap(group => group.items)) {
      const text = `${item.question} ${item.answer}`.toLowerCase();
      expect(text).toContain('cpv'); expect(text).toContain('plain');
    }
  });
  it('limits results to the selected category and handles no results', () => {
    const groups = searchFaq('', 1);
    expect(groups).toHaveLength(1);
    expect(groups[0]?.items.some(item => item.id.startsWith('faq-2-'))).toBe(true);
    expect(searchFaq('zzzz-no-matches', -1)).toEqual([]);
  });
});
describe('Contact email preparation', () => {
  it('addresses the team and safely encodes the entire user message', () => {
    const url = new URL(enquiryEmail({ name: 'Alex Smith', email: 'alex@example.com', company: 'A & B', reason: 'Bid services', message: 'Question? &subject=other\nSecond line' }));
    expect(url.protocol).toBe('mailto:');
    expect(url.pathname).toBe('contact@tenderbase.co.uk');
    expect(url.searchParams.get('subject')).toBe('Tenderbase enquiry: Bid services');
    expect(url.searchParams.get('body')).toBe('Question? &subject=other\nSecond line\n\nName: Alex Smith\nEmail: alex@example.com\nCompany: A & B');
  });
});