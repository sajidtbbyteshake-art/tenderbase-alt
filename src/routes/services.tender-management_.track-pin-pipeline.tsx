import { createFileRoute } from '@tanstack/react-router';
import { TmFeaturePage, featureHead } from '@/components/tenderbase/tm-feature-page';

export const Route = createFileRoute('/services/tender-management_/track-pin-pipeline')({
  head: () => featureHead('pipeline'),
  component: Page,
});
function Page() { return <TmFeaturePage kind="pipeline" />; }
