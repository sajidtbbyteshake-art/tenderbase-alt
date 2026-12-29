import { describe, expect, it } from 'vitest';
import { annualisedValue, deadlinePosition, faqJsonLd, locationSlug, showTenderSection } from './tender-story-data';
describe('tender contents access', () => {
  it('omits bid actions and team activity for signed-out visitors', () => {
    expect(showTenderSection('workspace', true)).toBe(false);
    expect(showTenderSection('activity', true)).toBe(false);
    expect(showTenderSection('scoring', true)).toBe(true);
  });
  it('keeps bid actions and team activity for subscribed visitors', () => {
    expect(showTenderSection('workspace', false)).toBe(true);
    expect(showTenderSection('activity', false)).toBe(true);
  });
});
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
import { awardShare, fillTemplate, isAwardedStage, supplierHistoryText, summaryStages, summaryTemplates } from './tender-story-data';
describe('awarded tender view', () => {
  it('shows award information only for the Awarded chip', () => {
    expect(summaryStages.filter(isAwardedStage)).toEqual(['Awarded']);
  });
});
describe('tender summary template', () => {
  it('provides a distinct template for each requested notice stage', () => {
    expect(summaryStages).toEqual(['PIN', 'Pipeline', 'Pre-Tender', 'Open', 'Closed', 'Awarded']);
    expect(new Set(summaryStages.map(stage => summaryTemplates[stage])).size).toBe(6);
    expect(summaryTemplates.Pipeline).toContain('not an invitation to bid');
    expect(summaryTemplates.Closed).toContain('does not by itself confirm an award');
    expect(fillTemplate(summaryTemplates.Awarded, {}).filter(s => s.variable && ['awardedValue', 'supplierCount'].includes(s.key ?? '')).map(s => s.text)).toEqual(['Not stated', 'Not stated']);
  });
  it('keeps fixed wording apart from notice variables', () => {
    expect(fillTemplate('{buyer} is inviting bids for {subject}.', { buyer: 'Hounslow', subject: 'home care' })).toEqual([
      { text: 'Hounslow', variable: true, key: 'buyer' },
      { text: ' is inviting bids for ', variable: false },
      { text: 'home care', variable: true, key: 'subject' },
      { text: '.', variable: false },
    ]);
  });
  it('shows a missing variable as not stated rather than inventing it', () => {
    expect(fillTemplate('Lots: {lots}', {})[1]).toEqual({ text: 'Not stated', variable: true, key: 'lots' });
  });
});
describe('generic supplier history', () => {
  it('uses the supplied count without care-specific wording', () => {
    expect(supplierHistoryText(3)).toBe('3 suppliers');
    expect(supplierHistoryText(1)).toBe('1 supplier');
  });
  it('does not invent a missing supplier count', () => {
    expect(supplierHistoryText(null)).toBe('Supplier count not stated in the available contract records.');
  });
});
describe('SME award share', () => {
  it('reports 16 of 38 awards as 42%', () => { expect(awardShare(16, 38)).toBe(42); });
  it('gives no share without awards', () => { expect(awardShare(0, 0)).toBeNull(); });
});

describe('tender interlinks and FAQ', () => {
  it('links a region only when a location page exists', () => {
    expect(locationSlug('Yorkshire and The Humber')).toBe('yorkshire-and-the-humber');
    expect(locationSlug('London')).toBe('london');
    expect(locationSlug('Isle of Man')).toBeNull();
  });
  it('fills FAQ answers from notice variables and marks missing ones as not stated', () => {
    const first = faqJsonLd({ buyer: 'Test Council', deadline: '1st Jan 2027' }).mainEntity[0]!;
    expect(first.name).toBe('When is the deadline for this Test Council tender?');
    expect(first.acceptedAnswer.text).toBe('Bids are due by 1st Jan 2027. The notice was published on Not stated.');
  });
});
