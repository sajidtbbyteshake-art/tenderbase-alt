import { createFileRoute } from '@tanstack/react-router';
import { TmFeaturePage, featureHead } from '@/components/tenderbase/tm-feature-page';

export const Route = createFileRoute('/services/tender-management_/advanced-tender-search')({
  head: () => featureHead('search'),
  component: Page,
});
function Page() { return <TmFeaturePage kind="search" />; }
