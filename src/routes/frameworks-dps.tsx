import { createFileRoute } from '@tanstack/react-router';
import { FrameworkTracker } from '@/components/tenderbase/framework-tracker';

export const Route = createFileRoute('/frameworks-dps')({
  component: FrameworkTracker,
  head: () => ({ meta: [
    { title: 'Frameworks & DPS Tracker Preview | Tenderbase' },
    { name: 'description', content: 'Explore a sample Tenderbase framework and DPS tracker with clear timelines, expiry dates, application status and relevant filters.' },
    { property: 'og:title', content: 'Frameworks & DPS Tracker | Tenderbase' },
    { property: 'og:description', content: 'A sample workspace for tracking framework expiry, estimated renewals and open DPS applications.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'robots', content: 'noindex' },
  ] }),
});