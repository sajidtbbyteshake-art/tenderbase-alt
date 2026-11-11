import { createFileRoute } from '@tanstack/react-router';
import { MarketInsightsPage, miHead } from '@/components/tenderbase/market-insights';

export const Route = createFileRoute('/services/market-insights_/complete-buyer-intel')({
  head: () => miHead('buyer'),
  component: Page,
});
function Page() { return <MarketInsightsPage kind="buyer" />; }
