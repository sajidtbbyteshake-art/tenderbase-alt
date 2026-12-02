import { describe, expect, it } from 'vitest';
import { feedbackEmail, isBelowAverage, ratings } from '@/components/tenderbase/feedback-data';

const quality = ratings[0]!;
describe('feedback follow-up', () => {
  it('asks follow-up questions only for the two lowest answers', () => {
    expect(isBelowAverage('Poor', quality)).toBe(true);
    expect(isBelowAverage('Average', quality)).toBe(true);
    expect(isBelowAverage('Good', quality)).toBe(false);
    expect(isBelowAverage('Excellent', quality)).toBe(false);
  });
  it('includes chosen issues only for below-average answers', () => {
    const url = decodeURIComponent(feedbackEmail({ name: 'A', email: 'a@b.c', company: '', occupation: '', service: 'Tender Alert Service', feedback: 'x',
      answers: { quality: 'Poor', timeliness: 'Satisfied' }, issues: { quality: ['Alerts'], timeliness: ['Slow'] }, details: {} }));
    expect(url).toContain('Issues: Alerts');
    expect(url).not.toContain('Issues: Slow');
  });
});
