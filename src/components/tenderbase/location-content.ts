// Draft location copy, generated from the location hierarchy. Replace per place via LocationPlace.content when supplied copy arrives.
import { childrenOf, type LocationPlace } from './location-data';
import { tenderExamples } from './construction-list-data';

const buyerTypes: Record<string, string[]> = {
  'united-kingdom': ['Central government departments', 'NHS trusts and integrated care boards', 'Local councils', 'Universities and colleges', 'Housing associations', 'Police, fire and emergency services'],
  scotland: ['Scottish Government and agencies', 'NHS Scotland health boards', 'Scottish local authorities', 'Universities and colleges', 'Housing associations'],
  wales: ['Welsh Government', 'NHS Wales health boards', 'Welsh local authorities', 'Universities and colleges', 'Housing associations'],
  'northern-ireland': ['Northern Ireland Executive departments', 'Health and Social Care trusts', 'District councils', 'Education Authority', 'Housing Executive'],
};
const defaultBuyers = ['County, city and borough councils', 'NHS trusts', 'Schools, academies and universities', 'Housing associations', 'Police and fire services'];

export const portalsFor = (place: LocationPlace) =>
  place.slug === 'scotland' || place.parent === 'scotland' ? 'Public Contracts Scotland'
  : place.slug === 'wales' ? 'Sell2Wales'
  : place.slug === 'northern-ireland' ? 'eTendersNI'
  : place.slug === 'united-kingdom' ? 'Find a Tender, Contracts Finder and the devolved portals'
  : 'Find a Tender and Contracts Finder';

export function draftContent(place: LocationPlace) {
  const n = place.name;
  const kids = childrenOf(place.slug).map((k) => k.name);
  const areas = (kids.length ? kids : place.areas).slice(0, 3).join(', ');
  const portals = portalsFor(place);
  return {
    intro: place.content?.intro ?? `Find live public sector tenders and contracts in ${n}${areas ? `, including ${areas}` : ''}. Tenderbase brings notices from ${portals} into one search, so you can filter by sector, track local buyers and get alerts when new work is published.`,
    buyers: place.content?.buyers ?? buyerTypes[place.slug] ?? defaultBuyers,
    insights: [
      { label: 'Frameworks', text: `Many ${n} buyers purchase through regional and national frameworks. Joining the right one can open years of call-off work.` },
      { label: 'Early notices', text: `Watch PINs and pipeline notices to see ${n} contracts months before they go to tender.` },
      { label: 'Renewals', text: `Track contract awards to know when incumbent ${n} contracts are due for renewal.` },
    ],
    steps: [
      { title: 'Set up local alerts', text: `Save a search for your sector in ${n} and get notified as soon as matching notices appear.` },
      { title: 'Know the buyer', text: 'Check past awards, spend and suppliers before deciding to bid.' },
      { title: 'Show local value', text: 'Social value, local employment and supply chains often carry real weight in evaluation.' },
      { title: 'Qualify early', text: 'Review eligibility, insurance and accreditation requirements before you commit time to a bid.' },
    ],
    faqs: place.content?.faqs ?? [
      { q: `Where are ${n} tenders published?`, a: `${n} public sector opportunities are published on ${portals}, as well as some buyer-specific portals. Tenderbase brings them together in one search.` },
      { q: `Who buys in ${n}?`, a: `Typical buyers include ${(buyerTypes[place.slug] ?? defaultBuyers).slice(0, 3).join(', ').toLowerCase()}.` },
      { q: `Can I get alerts for ${n} tenders only?`, a: `Yes. Save a search filtered to ${n} and your sectors, and Tenderbase will email you when new matching notices are published.` },
      { q: `Do I need to be based in ${n} to bid?`, a: 'Usually not. Most public contracts are open to any eligible supplier, though some lots or frameworks focus on local delivery.' },
      { q: 'Is there a free trial?', a: 'Yes. Tenderbase offers a 14-day free trial.' },
    ],
  };
}

/** Illustrative example notices for a place (not live data). */
export function examplesFor(place: LocationPlace) {
  const rows = tenderExamples.filter((t) =>
    place.level === 'country' ? t.nation !== 'Ireland' : place.level === 'nation' ? t.nation === place.name : t.location === place.name);
  return rows.slice(0, 5);
}
