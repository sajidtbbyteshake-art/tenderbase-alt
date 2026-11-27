import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/terms-and-condition')({
  beforeLoad: () => { throw redirect({ to: '/terms-and-conditions', statusCode: 301 }); },
});
