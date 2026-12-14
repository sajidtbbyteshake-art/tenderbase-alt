import { locations, type LocationPlace } from './location-data';
import type { ServiceSort } from './browse-services-data';

// Illustrative directory counts, not a feed of live opportunities.
const counts: Record<string, number> = {
  'united-kingdom': 33509, england: 19400, scotland: 2920, wales: 8882,
  'northern-ireland': 2307, london: 3208, 'south-east': 3140,
  'south-west': 2987, 'east-of-england': 3053, 'east-midlands': 3096,
  'west-midlands': 3012, 'yorkshire-and-the-humber': 3067,
  'north-west': 3055, 'north-east': 2999,
};
export type LocationEntry = LocationPlace & { count: number };
export const locationEntries: LocationEntry[] = locations.map((place) => ({ ...place, count: counts[place.slug] ?? 0 }));

export function sortLocations(list: LocationEntry[], sort: ServiceSort = 'az'): LocationEntry[] {
  const byName = (a: LocationEntry, b: LocationEntry) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
  return [...list].sort(sort === 'count'
    ? (a, b) => b.count - a.count || byName(a, b)
    : sort === 'za' ? (a, b) => byName(b, a) : byName);
}