import { createFileRoute } from "@tanstack/react-router";
import { Preserved } from '@/components/tenderbase/preserved';
import { Middle } from '@/components/tenderbase/middle';
import { FAQs, Sectors } from '@/components/tenderbase/supplement';
import { Header } from '@/components/tenderbase/header';

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({ meta: [
    { title: 'Tenderbase — Find, Manage & Win UK and Ireland Tenders' },
    { name: 'description', content: 'Find relevant UK and Ireland public sector tenders with AI-assisted search, manage opportunities, research buyers and get professional bid support.' },
    { property: 'og:title', content: 'Tenderbase — Your connected tender platform' },
    { property: 'og:description', content: 'Tender discovery, management, procurement intelligence and expert bid support for your next public sector opportunity.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});

function Index() {
  return <><Header /><main><Preserved section="top" /><Middle /><Sectors /><Preserved section="bottom" part="content" /><FAQs /></main><Preserved section="bottom" part="footer" /></>;
}
