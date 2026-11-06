import { createFileRoute } from '@tanstack/react-router';
import { TmFeaturePage, featureHead } from '@/components/tenderbase/tm-feature-page';

export const Route = createFileRoute('/services/tender-management_/saved-search-tenders-alert')({
  head: () => featureHead('saved'),
  component: Page,
});
function Page() { return <TmFeaturePage kind="saved" />; }
