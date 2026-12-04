import { createFileRoute } from '@tanstack/react-router';
import { CoreSearch } from '@/components/tenderbase/core-search';

export const Route = createFileRoute('/tender-search')({
  component: CoreSearch,
  head: () => ({ meta: [
    { title: 'Core Tender Search Preview | Tenderbase' },
    { name: 'description', content: 'A sample of the simplified Tenderbase tender search with status tabs and procurement type filters.' },
    { name: 'robots', content: 'noindex' },
  ] }),
});
