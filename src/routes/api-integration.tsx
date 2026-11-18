import { createFileRoute } from '@tanstack/react-router';
import { ApiIntegrationPage, apiMeta } from '@/components/tenderbase/api-integration';

const url = 'https://tenderbase-alt.lovable.app/api-integration';
export const Route = createFileRoute('/api-integration')({
  head: () => ({
    meta: [{ title: apiMeta.title }, { name: 'description', content: apiMeta.description }, { property: 'og:title', content: apiMeta.title }, { property: 'og:description', content: apiMeta.description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary_large_image' }],
    links: [{ rel: 'canonical', href: url }],
  }),
  component: Page,
});
function Page() { return <ApiIntegrationPage />; }
