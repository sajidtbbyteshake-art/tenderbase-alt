import { createFileRoute } from "@tanstack/react-router";
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { SmallBusiness } from '@/components/tenderbase/small-business';

export const Route = createFileRoute("/solutions/small-businesses")({
  component: Page,
  head: () => ({ meta: [
    { title: 'Tender Software for Small Businesses | Tenderbase' },
    { name: 'description', content: 'Find, track and judge UK and Irish public sector tenders in one place. Matched results, alerts and buyer research for SMEs, from £25 a month.' },
    { property: 'og:title', content: 'Tender Software for Small Businesses in the UK and Ireland' },
    { property: 'og:description', content: 'Matched tenders, alerts and buyer intelligence for sole traders and small teams. 14-day free trial.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});

function Page() {
  return <><Header /><main><SmallBusiness /></main><Preserved section="bottom" part="footer" /></>;
}
