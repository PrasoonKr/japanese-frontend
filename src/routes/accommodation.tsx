import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/accommodation')({
  beforeLoad: () => {
    throw redirect({ to: '/', replace: true });
  },
});
