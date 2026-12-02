import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/study-in-japan')({
  beforeLoad: () => {
    throw redirect({ to: '/', replace: true });
  },
});
