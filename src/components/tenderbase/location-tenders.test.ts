import { describe, expect, it } from 'vitest';
import { getLocation } from './location-data';
import { filterBySector, sectorExamplesFor } from './location-tenders';

describe('location sector examples', () => {
  const london = sectorExamplesFor(getLocation('london')!);
  it('covers five sectors with two examples each', () => {
    expect(london).toHaveLength(10);
    expect(filterBySector(london, 'Healthcare')).toHaveLength(2);
  });
  it('All returns every example', () => { expect(filterBySector(london, 'All')).toHaveLength(10); });
  it('Scotland uses Public Contracts Scotland', () => {
    expect(sectorExamplesFor(getLocation('scotland')!).every((t) => t.portal === 'Public Contracts Scotland')).toBe(true);
  });
});

import { filterLocationTenders as flt } from './location-tenders';
import { locations as locs } from './location-data';
describe('location tender filters', () => {
  const rows = sectorExamplesFor(locs.find((l) => l.slug === 'scotland')!);
  it('filters by notice type', () => { expect(flt(rows, { type: 'Framework' }).every((r) => r.type === 'Framework')).toBe(true); expect(flt(rows, { type: 'Framework' }).length).toBe(3); });
  it('searches by keyword', () => { expect(flt(rows, { query: 'audit' }).length).toBe(1); });
  it('sorts by value high to low', () => { expect(flt(rows, { sort: 'value' })[0]!.value).toBe('£6m'); });
});
