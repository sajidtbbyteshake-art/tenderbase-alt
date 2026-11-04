import { createFileRoute, notFound } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { LocationDetail } from '@/components/tenderbase/location-page';
import { draftContent } from '@/components/tenderbase/location-content';
import { getLocation, siteUrl, trailOf } from '@/components/tenderbase/location-data';

export const Route = createFileRoute('/locations/$slug')({
  loader: ({ params }) => {
    const place = getLocation(params.slug);
    if (!place) throw notFound();
    return { place };
  },
  component: LocationRoute,
  notFoundComponent: () => <><Header /><main className="loc-page"><h1>Location not found</h1></main></>,
  head: ({ params, loaderData }) => {
    const url = `${siteUrl}/locations/${params.slug}`;
    if (!loaderData) return { meta: [{ title: 'Location unavailable | Tenderbase' }, { name: 'robots', content: 'noindex' }] };
    const n = loaderData.place.name;
    const crumbs = [{ name: 'Locations', url: `${siteUrl}/locations` }, ...trailOf(params.slug).map((p) => ({ name: p.name, url: `${siteUrl}/locations/${p.slug}` }))];
    return {
      meta: [
        { title: `${n} Tenders & Public Sector Contracts | Tenderbase` },
        { name: 'description', content: `Find live ${n} tenders and public sector contracts. Filter by sector, research local buyers and get alerts with Tenderbase.` },
        { property: 'og:title', content: `${n} Tenders | Tenderbase` },
        { property: 'og:description', content: `Live public sector tenders and contracts in ${n}.` },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: url },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: draftContent(loaderData.place).faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }, { type: 'application/ld+json', children: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
      }) }],
    };
  },
});

function LocationRoute() {
  const { place } = Route.useLoaderData();
  return <><Header /><main><LocationDetail place={place} /></main><Preserved section="bottom" part="footer" /></>;
}
