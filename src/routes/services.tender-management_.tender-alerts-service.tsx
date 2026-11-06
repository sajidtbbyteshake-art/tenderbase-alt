import { createFileRoute } from '@tanstack/react-router';
import { TmFeaturePage, featureHead } from '@/components/tenderbase/tm-feature-page';

export const Route = createFileRoute('/services/tender-management_/tender-alerts-service')({
  head: () => featureHead('alerts'),
  component: Page,
});
function Page() { return <TmFeaturePage kind="alerts" />; }
