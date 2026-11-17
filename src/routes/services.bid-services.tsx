import { createFileRoute } from '@tanstack/react-router';
import { BidServicesPage, bsHead } from '@/components/tenderbase/bid-services';

export const Route = createFileRoute('/services/bid-services')({
  head: () => bsHead('overview'),
  component: Page,
});
function Page() { return <BidServicesPage kind="overview" />; }
