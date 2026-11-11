import { createFileRoute } from '@tanstack/react-router';
import { MarketInsightsPage, miHead } from '@/components/tenderbase/market-insights';

export const Route = createFileRoute('/services/market-insights')({
  head: () => miHead('overview'),
  component: Page,
});
function Page() { return <MarketInsightsPage kind="overview" />; }
