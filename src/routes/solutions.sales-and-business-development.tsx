import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { SolutionPage } from '@/components/tenderbase/solution-page';
import content from '@/components/tenderbase/solution-content.json';

export const Route = createFileRoute('/solutions/sales-and-business-development')({
  component: Page,
  head: () => ({ meta: [
    { title: `${content.salesDevelopment.title} | Tenderbase` },
    { name: 'description', content: content.salesDevelopment.description },
    { property: 'og:title', content: content.salesDevelopment.hero.title },
    { property: 'og:description', content: content.salesDevelopment.description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});
function Page() {
  return <><Header /><main><SolutionPage kind="salesDevelopment" /></main><Preserved section="bottom" part="footer" /></>;
}