import { describe, expect, it } from 'vitest';
import { matchServices, services, sortServices } from '@/components/tenderbase/browse-services-data';

describe('browse by service directory', () => {
  it('sorts A to Z by default', () => {
    const names = sortServices(services).map((s) => s.title);
    expect(names[0]).toBe('Accounting');
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
  it('sorts by most tenders first', () => {
    expect(sortServices(services, 'count')[0]?.title).toBe('Construction and Infrastructure');
  });
  it('matches titles and keyword tags', () => {
    expect(matchServices(services, 'roofing').map((s) => s.slug)).toEqual(['construction-and-infrastructure']);
    expect(matchServices(services, '  ')).toHaveLength(services.length);
  });
});
