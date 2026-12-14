import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { BrowseLocations } from '@/components/tenderbase/browse-locations';
import { nations, siteUrl } from '@/components/tenderbase/location-data';

const url = `${siteUrl}/locations`;
export const Route = createFileRoute('/locations/')({
  validateSearch: (search: Record<string, unknown>): { sort?: string } => typeof search['sort'] === 'string' ? { sort: search['sort'] } : {},
  component: () => <><Header /><main><BrowseLocations /></main><Preserved section="bottom" part="footer" /></>,
  head: () => ({
    meta: [
      { title: 'Browse Public Sector Tenders by Location | UK & Ireland | Tenderbase' },
      { name: 'description', content: 'Find public sector tenders and contracts by nation, region and city across England, Scotland, Wales and Northern Ireland.' },
      { property: 'og:title', content: 'Browse Tenders by Location | Tenderbase' },
      { property: 'og:description', content: 'Public sector tenders by nation, region and city across the UK.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Tenders by location', url,
      hasPart: nations().map((n) => ({ '@type': 'WebPage', name: `${n.name} tenders`, url: `${url}/${n.slug}` })),
    }) }],
  }),
});
