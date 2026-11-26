import { createFileRoute } from '@tanstack/react-router';
import { PricingPage } from '@/components/tenderbase/pricing-page';

export const Route = createFileRoute('/pricing')({
  head: () => ({ meta: [
    { title: 'Tenderbase Pricing & Plans | UK & Ireland Tenders' },
    { name: 'description', content: 'Compare Tenderbase plans for regional, UK-wide and Ireland tender coverage. Explore team access, annual savings and a 14-day free trial.' },
    { property: 'og:title', content: 'Tenderbase Pricing & Plans' },
    { property: 'og:description', content: 'Choose tender coverage and additional team access, with 25% savings on annual plans.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://tenderbase-alt.lovable.app/pricing' }] }),
  component: PricingPage,
});