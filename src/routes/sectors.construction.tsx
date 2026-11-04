import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { Construction } from '@/components/tenderbase/construction';

export const Route = createFileRoute('/sectors/construction')({
  component: ConstructionPage,
  head: () => ({ meta: [
    { title: 'Construction and Infrastructure Tenders in the UK and Ireland | Tenderbase' },
    { name: 'description', content: 'Find public sector construction tenders, set trade and region alerts, research buyers and prepare bids with Tenderbase. Plans from £25 a month plus VAT.' },
    { property: 'og:title', content: 'Construction and Infrastructure Tenders | Tenderbase' },
    { property: 'og:description', content: 'Discover UK and Irish construction opportunities, early notices, buyer intelligence and professional bid support.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});
function ConstructionPage() {
  return <><Header /><main><Construction /></main><Preserved section="bottom" part="footer" /></>;
}