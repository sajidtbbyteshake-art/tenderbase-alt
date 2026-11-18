import { describe, expect, it } from 'vitest';
import { counts, toolPages, valueBands } from '@/components/tenderbase/platform-tools-content';

describe('platform tools rules', () => {
  it('offers sixteen region filters', () => expect(counts.tenders.regions).toHaveLength(16));
  it('offers six contract value bands', () => expect(valueBands).toHaveLength(6));
  it('prices the document request add-on at £10 for five requests', () =>
    expect(JSON.stringify(toolPages.tenders.sections)).toContain('£10 a month for a bundle of five requests'));
  it('lists plan coverage at £25, £33, £42 and £55', () => {
    const plans = toolPages.suppliers.sections.find(s => s.id === 'plan-coverage')!;
    expect(plans.items.map(i => i.copy.match(/£\d+/)?.[0])).toEqual(['£25', '£33', '£42', '£55']);
  });
  it('never mentions VAT', () => expect(JSON.stringify(toolPages)).not.toMatch(/VAT/));
});
