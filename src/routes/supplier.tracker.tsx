import { createFileRoute } from '@tanstack/react-router';
import { ToolPage, toolHead } from '@/components/tenderbase/platform-tools';

export const Route = createFileRoute('/supplier/tracker')({
  head: () => toolHead('suppliers'),
  component: Page,
});
function Page() { return <ToolPage kind="suppliers" />; }
