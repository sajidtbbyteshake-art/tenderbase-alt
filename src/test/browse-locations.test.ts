import { describe, expect, it } from 'vitest';
import { locationEntries, sortLocations } from '@/components/tenderbase/browse-locations-data';

describe('browse by location sorting', () => {
  it('defaults to alphabetical ascending order', () => {
    const names = sortLocations(locationEntries).map((place) => place.name);
    expect(names[0]).toBe('East Midlands');
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
  it('sorts alphabetically descending', () => {
    expect(sortLocations(locationEntries, 'za').map((place) => place.name)).toEqual(sortLocations(locationEntries).map((place) => place.name).reverse());
  });
  it('sorts largest tender counts first without changing the source', () => {
    const before = [...locationEntries];
    const sorted = sortLocations(locationEntries, 'count');
    expect(sorted[0]?.name).toBe('United Kingdom');
    expect(sorted.map((place) => place.count)).toEqual(locationEntries.map((place) => place.count).sort((a, b) => b - a));
    expect(locationEntries).toEqual(before);
  });
});