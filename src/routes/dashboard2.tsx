import { createFileRoute } from '@tanstack/react-router';
import { Dashboard2 } from '@/components/tenderbase/dashboard2';

export const Route = createFileRoute('/dashboard2')({
  component: Dashboard2,
  head: () => ({ meta: [
    { title: 'Dashboard 2 – Guided Tender Workspace | Tenderbase' },
    { name: 'description', content: 'A clean, stage-aware Tenderbase dashboard that always shows your single most useful next step.' },
    { property: 'og:title', content: 'Tenderbase Guided Dashboard' },
    { property: 'og:description', content: 'Stage-aware guidance from profile setup to managing live bids.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
});
