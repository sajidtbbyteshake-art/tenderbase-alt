import { createFileRoute } from '@tanstack/react-router';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { SolutionPage } from '@/components/tenderbase/solution-page';
import content from '@/components/tenderbase/solution-content.json';

export const Route = createFileRoute('/solutions/bid-managers')({
  component: Page,
  head: () => ({ meta: [
    { title: `${content.bidManagers.title} | Tenderbase` },
    { name: 'description', content: content.bidManagers.description },
    { property: 'og:title', content: content.bidManagers.hero.title },
    { property: 'og:description', content: content.bidManagers.description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});
function Page() {
  return <><Header /><main><SolutionPage kind="bidManagers" /></main><Preserved section="bottom" part="footer" /></>;
}