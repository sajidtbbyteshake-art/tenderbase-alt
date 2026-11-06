import { createFileRoute } from '@tanstack/react-router';
import { TmFeaturePage, featureHead } from '@/components/tenderbase/tm-feature-page';

export const Route = createFileRoute('/services/tender-management_/tender-scoring-system')({
  head: () => featureHead('scoring'),
  component: Page,
});
function Page() { return <TmFeaturePage kind="scoring" />; }
