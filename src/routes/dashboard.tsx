import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/tenderbase/dashboard';

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
  head: () => ({ meta: [
    { title: 'Dashboard – Your Guided Tender Workspace | Tenderbase' },
    { name: 'description', content: 'Pick a goal and Tenderbase guides you to matching tenders, deadlines, market intelligence, pipeline and team tasks.' },
    { property: 'og:title', content: 'Tenderbase Dashboard' },
    { property: 'og:description', content: 'A guided, goal-based dashboard for finding, tracking and winning public sector tenders.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
});
