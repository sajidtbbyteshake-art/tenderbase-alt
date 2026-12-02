import { createFileRoute } from '@tanstack/react-router';
import { FeedbackPage } from '@/components/tenderbase/feedback-page';

const title = 'Share your feedback | Tenderbase';
const description = 'Rate Tenderbase services and tell us what to improve.';
export const Route = createFileRoute('/feedback')({
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: FeedbackPage,
});
