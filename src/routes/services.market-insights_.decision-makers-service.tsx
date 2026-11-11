import { createFileRoute } from '@tanstack/react-router';
import { MarketInsightsPage, miHead } from '@/components/tenderbase/market-insights';

export const Route = createFileRoute('/services/market-insights_/decision-makers-service')({
  head: () => miHead('decision'),
  component: Page,
});
function Page() { return <MarketInsightsPage kind="decision" />; }
