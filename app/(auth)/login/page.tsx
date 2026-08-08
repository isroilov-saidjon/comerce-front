import type { Metadata } from 'next';
import { Suspense } from 'react';

import { GuestGuard } from '@/features/auth-guard';
import { Spinner } from '@/shared/ui';
import { LoginPage } from '@/views/login';

export const metadata: Metadata = {
  title: 'Kirish — CoMerce',
};

export default function Page() {
  return (
    <Suspense fallback={<FullScreenSpinner />}>
      <GuestGuard>
        <LoginPage />
      </GuestGuard>
    </Suspense>
  );
}

function FullScreenSpinner() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background">
      <Spinner className="size-6 text-muted-foreground" />
    </div>
  );
}
