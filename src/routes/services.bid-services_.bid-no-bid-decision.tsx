import { createFileRoute } from '@tanstack/react-router';
import { BidServicesPage, bsHead } from '@/components/tenderbase/bid-services';

export const Route = createFileRoute('/services/bid-services_/bid-no-bid-decision')({
  head: () => bsHead('nobid'),
  component: Page,
});
function Page() { return <BidServicesPage kind="nobid" />; }
