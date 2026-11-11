import { createFileRoute } from '@tanstack/react-router';
import { MarketInsightsPage, miHead } from '@/components/tenderbase/market-insights';

export const Route = createFileRoute('/services/market-insights_/complete-supplier-intel')({
  head: () => miHead('supplier'),
  component: Page,
});
function Page() { return <MarketInsightsPage kind="supplier" />; }
