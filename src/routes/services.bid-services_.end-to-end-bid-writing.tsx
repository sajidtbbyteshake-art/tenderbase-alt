import { createFileRoute } from '@tanstack/react-router';
import { BidServicesPage, bsHead } from '@/components/tenderbase/bid-services';

export const Route = createFileRoute('/services/bid-services_/end-to-end-bid-writing')({
  head: () => bsHead('writing'),
  component: Page,
});
function Page() { return <BidServicesPage kind="writing" />; }
