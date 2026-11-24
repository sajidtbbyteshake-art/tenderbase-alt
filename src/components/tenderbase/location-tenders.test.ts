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
