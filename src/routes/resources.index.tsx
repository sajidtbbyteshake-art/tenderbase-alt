import { createFileRoute } from '@tanstack/react-router';
import { ResourcesHub } from '@/components/tenderbase/resources-page';

export const Route = createFileRoute('/resources/')({
  head: () => ({ meta: [
    { title: 'Blogs & Resources | Tenderbase' },
    { name: 'description', content: 'Explore Tenderbase procurement guides, industry news and practical advice for public sector tendering.' },
    { property: 'og:title', content: 'Blogs & Resources | Tenderbase' },
    { property: 'og:description', content: 'Procurement guides, industry news and practical advice for public sector tendering.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://tenderbase-alt.lovable.app/resources' }] }),
  component: ResourcesHub,
});