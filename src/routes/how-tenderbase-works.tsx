import { createFileRoute } from '@tanstack/react-router';
import { HowItWorksPage } from '@/components/tenderbase/how-it-works-page';
import { howContent } from '@/components/tenderbase/how-it-works-content';

const url = 'https://tenderbase-alt.lovable.app/how-tenderbase-works';
export const Route = createFileRoute('/how-tenderbase-works')({
  head: () => ({
    meta: [
      { title: howContent.meta.title },
      { name: 'description', content: howContent.meta.description },
      { property: 'og:title', content: howContent.meta.title },
      { property: 'og:description', content: howContent.meta.description },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }),
  component: HowItWorksPage,
});
