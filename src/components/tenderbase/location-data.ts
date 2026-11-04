// Location hierarchy for SEO pages: Country hub > Nation > Region > (future) County/City.
// Content fields are intentionally empty placeholders until supplied copy arrives.
export type LocationLevel = 'country' | 'nation' | 'region';
export type LocationPlace = {
  slug: string;
  name: string;
  level: LocationLevel;
  parent?: string;
  /** Key cities/areas shown as chips (structure only). */
  areas: string[];
  /** Placeholder content slots, filled later with supplied copy. */
  content?: { intro?: string; buyers?: string[]; faqs?: { q: string; a: string }[] };
};

const r = (slug: string, name: string, parent: string, areas: string[]): LocationPlace => ({ slug, name, level: 'region', parent, areas });

export const locations: LocationPlace[] = [
  { slug: 'united-kingdom', name: 'United Kingdom', level: 'country', areas: [] },
  { slug: 'england', name: 'England', level: 'nation', parent: 'united-kingdom', areas: ['London', 'Birmingham', 'Manchester', 'Leeds', 'Bristol'] },
  { slug: 'scotland', name: 'Scotland', level: 'nation', parent: 'united-kingdom', areas: ['Edinburgh', 'Glasgow', 'Aberdeen', 'Dundee'] },
  { slug: 'wales', name: 'Wales', level: 'nation', parent: 'united-kingdom', areas: ['Cardiff', 'Swansea', 'Newport', 'Wrexham'] },
  { slug: 'northern-ireland', name: 'Northern Ireland', level: 'nation', parent: 'united-kingdom', areas: ['Belfast', 'Derry', 'Lisburn', 'Newry'] },
  r('london', 'London', 'england', ['Westminster', 'Camden', 'Croydon', 'Tower Hamlets']),
  r('south-east', 'South East', 'england', ['Kent', 'Surrey', 'Hampshire', 'Oxfordshire']),
  r('south-west', 'South West', 'england', ['Bristol', 'Devon', 'Cornwall', 'Somerset']),
  r('east-of-england', 'East of England', 'england', ['Cambridgeshire', 'Norfolk', 'Suffolk', 'Essex']),
  r('east-midlands', 'East Midlands', 'england', ['Nottingham', 'Leicester', 'Derby', 'Lincolnshire']),
  r('west-midlands', 'West Midlands', 'england', ['Birmingham', 'Coventry', 'Wolverhampton', 'Staffordshire']),
  r('yorkshire-and-the-humber', 'Yorkshire and the Humber', 'england', ['Leeds', 'Sheffield', 'York', 'Hull']),
  r('north-west', 'North West', 'england', ['Manchester', 'Liverpool', 'Lancashire', 'Cheshire']),
  r('north-east', 'North East', 'england', ['Newcastle', 'Sunderland', 'Durham', 'Middlesbrough']),
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
export const childrenOf = (slug: string) => locations.filter((l) => l.parent === slug);
export const trailOf = (slug: string): LocationPlace[] => {
  const out: LocationPlace[] = [];
  let cur = getLocation(slug);
  while (cur) { out.unshift(cur); cur = cur.parent ? getLocation(cur.parent) : undefined; }
  return out;
};
export const nations = () => locations.filter((l) => l.level === 'nation');
export const siteUrl = 'https://tenderbase-alt.lovable.app';
