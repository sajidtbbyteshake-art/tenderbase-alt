import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '@/components/tenderbase/company-pages';
import { companyHead } from '@/components/tenderbase/company-utils';

export const Route = createFileRoute('/about')({
  head: () => companyHead('about'),
  component: AboutPage,
});