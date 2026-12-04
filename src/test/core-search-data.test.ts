import { describe, expect, it } from 'vitest';
import { SAMPLE_NOTICES, filterNotices, statusCounts, type SearchFilters } from '@/components/tenderbase/core-search-data';

const base: SearchFilters = { status: 'all', vehicles: [], location: 'all', value: 'any', query: '' };

describe('core tender search filters', () => {
  it('Early stage groups PIN, Pipeline and Pre-Tender notices', () => {
    const stages = new Set(filterNotices(SAMPLE_NOTICES, { ...base, status: 'early' }).map((n) => n.stage));
    expect([...stages].sort()).toEqual(['PIN', 'Pipeline', 'Pre-Tender']);
  });
  it('Live shows only open notices', () => {
    expect(filterNotices(SAMPLE_NOTICES, { ...base, status: 'live' }).every((n) => n.stage === 'Open')).toBe(true);
  });
  it('procurement type combines with status', () => {
    const rows = filterNotices(SAMPLE_NOTICES, { ...base, status: 'live', vehicles: ['DPS'] });
    expect(rows.map((n) => n.id)).toEqual(['48199870']);
  });
  it('tab counts follow other filters but ignore the selected tab', () => {
    const c = statusCounts(SAMPLE_NOTICES, { ...base, status: 'live', vehicles: ['Framework'] });
    expect(c).toEqual({ all: 3, live: 1, early: 1, awarded: 0, closed: 1 });
  });
});
