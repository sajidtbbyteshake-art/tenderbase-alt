import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { TenderManagement } from '@/components/tenderbase/tender-management';
import { tm } from '@/components/tenderbase/tender-management-content';

const url = 'https://tenderbase-alt.lovable.app/services/tender-management';
export const Route = createFileRoute('/services/tender-management')({
  component: Page,
  head: () => ({
    meta: [
      { title: tm.metaTitle },
      { name: 'description', content: tm.metaDescription },
      { property: 'og:title', content: tm.metaTitle },
      { property: 'og:description', content: tm.metaDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }),
});
function Page() {
  return <><Header /><main><TenderManagement /></main><Preserved section="bottom" part="footer" /></>;
}
