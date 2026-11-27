import { createFileRoute } from '@tanstack/react-router';
import { LegalPage, type LegalSection } from '@/components/tenderbase/legal-page';
import sections from '@/components/tenderbase/privacy-content.json';

const url = 'https://tenderbase-alt.lovable.app/privacy-policy';
const t = 'Privacy Policy | Tenderbase';
const d = 'How Tenderbase Ltd collects, uses and protects personal data under UK GDPR, and how to exercise your rights.';
export const Route = createFileRoute('/privacy-policy')({
  head: () => ({ meta: [{ title: t }, { name: 'description', content: d }, { property: 'og:title', content: t }, { property: 'og:description', content: d }, { property: 'og:type', content: 'article' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary' }], links: [{ rel: 'canonical', href: url }] }),
  component: () => <LegalPage title="Privacy Policy" updated="27 November 2026" intro="How Tenderbase Ltd collects, uses and protects your personal data, and the rights you have under UK data protection law." sections={sections as LegalSection[]} />,
});
