// Illustrative directory of service categories. Counts are sample figures, not live data.
export type ServiceIcon = 'construction' | 'it' | 'transport' | 'health' | 'consultancy' | 'web' | 'accounting' | 'materials' | 'electronics' | 'food';
export type ServiceEntry = { title: string; slug: string; icon: ServiceIcon; count: number; tags: string[]; local?: '/sectors/construction' };
export type ServiceSort = 'az' | 'za' | 'count';

export const serviceSorts: { id: ServiceSort; label: string }[] = [
  { id: 'az', label: 'Name: A to Z' },
  { id: 'za', label: 'Name: Z to A' },
  { id: 'count', label: 'Most tenders first' },
];

export const services: ServiceEntry[] = [
  { title: 'Construction and Infrastructure', slug: 'construction-and-infrastructure', icon: 'construction', count: 2014, tags: ['Groundworks', 'Roofing', 'Refurbishment'], local: '/sectors/construction' },
  { title: 'Information Technology', slug: 'information-technology', icon: 'it', count: 1236, tags: ['Cloud', 'Cyber security', 'Software'] },
  { title: 'Public Transportation and Mobility', slug: 'public-transportation-and-mobility', icon: 'transport', count: 612, tags: ['Bus services', 'Rail', 'Fleet'] },
  { title: 'NHS Trust', slug: 'nhs-trust', icon: 'health', count: 858, tags: ['Clinical services', 'Medical equipment', 'Estates'] },
  { title: 'Consultancy', slug: 'consultancy', icon: 'consultancy', count: 947, tags: ['Strategy', 'Research', 'Programme support'] },
  { title: 'Website Design', slug: 'website-design', icon: 'web', count: 184, tags: ['Web build', 'UX', 'Hosting'] },
  { title: 'Accounting', slug: 'accounting', icon: 'accounting', count: 231, tags: ['Audit', 'Payroll', 'Tax advice'] },
  { title: 'Raw Materials', slug: 'raw-materials', icon: 'materials', count: 296, tags: ['Aggregates', 'Timber', 'Steel'] },
  { title: 'Electronics', slug: 'electronics', icon: 'electronics', count: 342, tags: ['Devices', 'Components', 'AV equipment'] },
  { title: 'Food & Agriculture', slug: 'food-and-agriculture', icon: 'food', count: 418, tags: ['Catering', 'Fresh produce', 'Grounds'] },
];

export function sortServices(list: ServiceEntry[], sort: ServiceSort = 'az'): ServiceEntry[] {
  const byName = (a: ServiceEntry, b: ServiceEntry) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });
  const out = [...list];
  if (sort === 'count') return out.sort((a, b) => b.count - a.count || byName(a, b));
  out.sort(byName);
  return sort === 'za' ? out.reverse() : out;
}

export function matchServices(list: ServiceEntry[], query: string): ServiceEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter((s) => s.title.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q)));
}
