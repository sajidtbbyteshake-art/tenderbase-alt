import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { BuyerProfile } from '@/components/tenderbase/buyer-profile';

export const Route = createFileRoute('/buyers/hampshire-and-isle-of-wight-constabulary')({
  component: Page,
  head: () => ({ meta: [
    { title: 'Hampshire and Isle of Wight Constabulary Tenders & Buyer Intelligence | Tenderbase' },
    { name: 'description', content: 'Tenders, contract awards, incumbent suppliers, CPV spend and procurement contacts for Hampshire and Isle of Wight Constabulary.' },
    { property: 'og:title', content: 'Hampshire and Isle of Wight Constabulary Buyer Profile | Tenderbase' },
    { property: 'og:description', content: 'Procurement activity, spend trends and supplier intelligence for Hampshire and Isle of Wight Constabulary.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});
function Page() {
  return <><Header /><main><BuyerProfile /></main><Preserved section="bottom" part="footer" /></>;
}
