import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { BrowseServices } from '@/components/tenderbase/browse-services';
import { siteUrl } from '@/components/tenderbase/location-data';

const url = `${siteUrl}/search-by-service`;
export const Route = createFileRoute('/search-by-service')({
  component: () => <><Header /><main><BrowseServices /></main><Preserved section="bottom" part="footer" /></>,
  head: () => ({
    meta: [
      { title: 'Browse Tenders by Service | Tenderbase' },
      { name: 'description', content: 'Explore UK and Ireland public sector tenders by service category, from construction and IT to healthcare and consultancy.' },
      { property: 'og:title', content: 'Browse Tenders by Service | Tenderbase' },
      { property: 'og:description', content: 'Public sector tenders by service category across the UK and Ireland.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }),
});
