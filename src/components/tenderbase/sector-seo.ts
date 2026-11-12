import { constructionTrades, ukRegions } from './construction-list-data';

export const site = 'https://tenderbase-alt.lovable.app';
export const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const regionFromSlug = (slug?: string) => ukRegions.find(r => slugify(r) === slug);
export const tradeFromSlug = (slug?: string) => constructionTrades.find(t => slugify(t) === slug);
export const relatedSectors = [
  ['Facilities management', 'facilities-management'], ['Cleaning', 'cleaning'], ['Healthcare', 'healthcare'],
  ['IT & digital', 'it-and-digital'], ['Housing', 'housing'], ['Transport', 'transport'],
] as const;

export function constructionSeo(region?: string, trade?: string) {
  const subject = trade ? `${trade} Tenders` : 'Construction Tenders and Contracts';
  const place = region ?? 'the UK and Ireland';
  const title = `${subject} in ${place}`;
  const qs = new URLSearchParams();
  if (region) qs.set('region', slugify(region));
  if (trade) qs.set('trade', slugify(trade));
  const q = qs.toString();
  const url = `${site}/sectors/construction${q ? `?${q}` : ''}`;
  const description = `Find public sector ${(trade ?? 'construction').toLowerCase()} tenders in ${place}. Search live notices, set alerts, research buyers and prepare bids with Tenderbase.`;
  const crumbs = [['Home', `${site}/`], ['Sectors', `${site}/sectors/construction`], ['Construction', `${site}/sectors/construction`]];
  if (trade) crumbs.push([trade, `${site}/sectors/construction?trade=${slugify(trade)}`]);
  if (region) crumbs.push([region, url]);
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  return { title, place, subject, url, description, breadcrumb };
}
