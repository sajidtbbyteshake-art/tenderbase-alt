import { createFileRoute } from '@tanstack/react-router';
import { FaqPage } from '@/components/tenderbase/company-pages';
import { companyHead } from '@/components/tenderbase/company-utils';

export const Route = createFileRoute('/faq')({
  head: () => companyHead('faq'),
  component: FaqPage,
});