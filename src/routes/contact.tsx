import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/tenderbase/company-pages';
import { companyHead } from '@/components/tenderbase/company-utils';

export const Route = createFileRoute('/contact')({
  head: () => companyHead('contact'),
  component: ContactPage,
});