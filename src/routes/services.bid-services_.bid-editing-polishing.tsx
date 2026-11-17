import { createFileRoute } from '@tanstack/react-router';
import { BidServicesPage, bsHead } from '@/components/tenderbase/bid-services';

export const Route = createFileRoute('/services/bid-services_/bid-editing-polishing')({
  head: () => bsHead('editing'),
  component: Page,
});
function Page() { return <BidServicesPage kind="editing" />; }
