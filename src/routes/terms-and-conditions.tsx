import { createFileRoute } from '@tanstack/react-router';
import { LegalPage, type LegalSection } from '@/components/tenderbase/legal-page';
import sections from '@/components/tenderbase/terms-content.json';

const url = 'https://tenderbase-alt.lovable.app/terms-and-conditions';
const t = 'Terms & Conditions | Tenderbase';
const d = 'The terms that govern access to and use of the Tenderbase platform, subscriptions, tender data and bid support services.';
export const Route = createFileRoute('/terms-and-conditions')({
  head: () => ({ meta: [{ title: t }, { name: 'description', content: d }, { property: 'og:title', content: t }, { property: 'og:description', content: d }, { property: 'og:type', content: 'article' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary' }], links: [{ rel: 'canonical', href: url }] }),
  component: () => <LegalPage title="Terms & Conditions" updated="27 November 2026" intro="These terms govern your use of the Tenderbase website, platform, subscriptions and bid support services. Please read them carefully." sections={sections as LegalSection[]} />,
});
