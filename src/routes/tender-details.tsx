import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/tender-details')({
  beforeLoad: () => {
    throw redirect({ to: '/tenders/hounslow-homecare-services', statusCode: 301 });
  },
});