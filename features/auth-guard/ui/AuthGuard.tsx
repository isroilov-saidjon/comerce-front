'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

import { useSession } from '@/entities/session';
import { ROUTES } from '@/shared/config/routes';
import { Spinner } from '@/shared/ui';

/**
 * Faqat login qilgan foydalanuvchi uchun.
 *
 * Bu **UX qatlami**: sahifani ko'rsatmaslik. Ma'lumot baribir backend'dan
 * keladi va u har so'rovda JWT'ni tekshiradi — guard'ni chetlab o'tish
 * hech qanday ma'lumot bermaydi.
 */
export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession();

  useEffect(() => {
    if (status !== 'anonymous') return;

    // Login qilgach foydalanuvchi kelgan sahifasiga qaytadi.
    const next = pathname && pathname !== ROUTES.dashboard ? pathname : null;

    router.replace(
      next ? `${ROUTES.login}?next=${encodeURIComponent(next)}` : ROUTES.login,
    );
  }, [status, pathname, router]);

  if (status !== 'authenticated') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <Spinner className="size-6 text-muted-foreground" />
      </div>
    );
  }

  return <>{children}</>;
}
