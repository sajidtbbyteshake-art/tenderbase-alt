import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { SupplierProfile } from '@/components/tenderbase/supplier-profile';

export const Route = createFileRoute('/suppliers/harlow-reed-building-services')({
  component: Page,
  head: () => ({ meta: [
    { title: 'Harlow & Reed Building Services Supplier Profile | Tenderbase' },
    { name: 'description', content: 'Public sector contract awards, buyers, expiring contracts and category mix for Harlow & Reed Building Services Ltd.' },
    { property: 'og:title', content: 'Harlow & Reed Building Services Supplier Profile | Tenderbase' },
    { property: 'og:description', content: 'Awarded contracts, key buyers and upcoming renewals for this public sector supplier.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});
function Page() {
  return <><Header /><main><SupplierProfile /></main><Preserved section="bottom" part="footer" /></>;
}
