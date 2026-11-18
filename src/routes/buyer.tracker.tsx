import { createFileRoute } from '@tanstack/react-router';
import { ToolPage, toolHead } from '@/components/tenderbase/platform-tools';

export const Route = createFileRoute('/buyer/tracker')({
  head: () => toolHead('buyers'),
  component: Page,
});
function Page() { return <ToolPage kind="buyers" />; }
