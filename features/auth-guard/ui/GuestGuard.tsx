'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

import { useSession } from '@/entities/session';
import { ROUTES } from '@/shared/config/routes';
import { Spinner } from '@/shared/ui';

/** Login qilgan foydalanuvchi login sahifasida qolib ketmasligi uchun. */
export function GuestGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();

  useEffect(() => {
    if (status !== 'authenticated') return;

    const next = searchParams.get('next');
    router.replace(next?.startsWith('/') ? next : ROUTES.dashboard);
  }, [status, router, searchParams]);

  if (status === 'initializing') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <Spinner className="size-6 text-muted-foreground" />
      </div>
    );
  }

  return <>{children}</>;
}
