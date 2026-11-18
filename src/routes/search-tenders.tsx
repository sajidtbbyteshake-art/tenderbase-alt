import { createFileRoute } from '@tanstack/react-router';
import { ToolPage, toolHead } from '@/components/tenderbase/platform-tools';

export const Route = createFileRoute('/search-tenders')({
  head: () => toolHead('tenders'),
  component: Page,
});
function Page() { return <ToolPage kind="tenders" />; }
