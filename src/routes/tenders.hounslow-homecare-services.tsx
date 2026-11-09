import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { TenderDetails } from '@/components/tenderbase/tender-details';

export const Route = createFileRoute('/tenders/hounslow-homecare-services')({
  component: Page,
  head: () => ({ meta: [
    { title: 'Hounslow Homecare Services and Carers Short Breaks Tender | Tenderbase' },
    { name: 'description', content: 'Tender details for the London Borough of Hounslow homecare services and carers short breaks contract: deadline, timeline, CPV codes and buyer contact.' },
    { property: 'og:title', content: 'Hounslow Homecare Services Tender | Tenderbase' },
    { property: 'og:description', content: 'Deadline, procurement timeline, classification and buyer intelligence for this London Borough of Hounslow tender.' },
    { property: 'og:type', content: 'article' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});
function Page() {
  return <><Header /><main><TenderDetails /></main><Preserved section="bottom" part="footer" /></>;
}
