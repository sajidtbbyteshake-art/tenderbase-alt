import { createFileRoute } from '@tanstack/react-router';
import { ResourceArticle } from '@/components/tenderbase/resources-page';
import content from '@/components/tenderbase/resources-content.json';

export const Route = createFileRoute('/resources/how-to-spot-uk-it-tender-opportunities')({
  head: () => ({ meta: [
    { title: 'How to Spot UK IT Tender Opportunities Early | Tenderbase' },
    { name: 'description', content: content.description },
    { property: 'og:title', content: content.title },
    { property: 'og:description', content: content.description },
    { property: 'og:type', content: 'article' },
    { property: 'article:published_time', content: content.published },
    ...(content.image.startsWith('https://') ? [
      { property: 'og:image', content: content.image },
      { name: 'twitter:image', content: content.image },
    ] : []),
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://tenderbase-alt.lovable.app/resources/how-to-spot-uk-it-tender-opportunities' }] }),
  component: ResourceArticle,
});