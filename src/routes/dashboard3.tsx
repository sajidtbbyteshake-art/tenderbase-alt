import { createFileRoute } from '@tanstack/react-router';
import { Dashboard3 } from '@/components/tenderbase/dashboard3';

export const Route = createFileRoute('/dashboard3')({
  component: Dashboard3,
  head: () => ({ meta: [
    { title: 'Dashboard 3 – Your Tendering Workspace | Tenderbase' },
    { name: 'description', content: 'An illustrated Tenderbase workspace with your tender journey, shortlist, task management, success tips and quick actions.' },
    { property: 'og:title', content: 'Tenderbase Dashboard 3 – Find, Manage and Win' },
    { property: 'og:description', content: 'Discover opportunities, manage your tasks and take the next step with Tenderbase.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'robots', content: 'noindex' },
  ] }),
});
