import { createFileRoute } from '@tanstack/react-router';
import { CoreSearch } from '@/components/tenderbase/core-search';

export const Route = createFileRoute('/tender-search')({
  validateSearch: (search: Record<string, unknown>): { q?: string } => { const q = search['q']; return typeof q === 'string' && q.trim() ? { q } : {}; },
  component: Page,
  head: () => ({ meta: [
    { title: 'Core Tender Search Preview | Tenderbase' },
    { name: 'description', content: 'A sample of the simplified Tenderbase tender search with status tabs and procurement type filters.' },
    { name: 'robots', content: 'noindex' },
  ] }),
});
function Page() { const { q } = Route.useSearch(); return <CoreSearch key={q ?? ''} initialQuery={q ?? ''} />; }
