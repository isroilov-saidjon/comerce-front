'use client';

import { ShieldOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

import { useCan } from '@/entities/session';
import { ROUTES } from '@/shared/config/routes';
import { Button, EmptyState } from '@/shared/ui';

/**
 * Permission talab qiladigan sahifalar uchun.
 *
 * Ruxsat yo'q bo'lsa — 403 kutib turmasdan, tushunarli xabar ko'rsatiladi
 * (PRD 6-bo'lim).
 */
export function PermissionGuard({
  permission,
  mode = 'all',
  children,
}: {
  permission: string | readonly string[];
  mode?: 'all' | 'any';
  children: ReactNode;
}) {
  const router = useRouter();
  const allowed = useCan(permission, mode);

  if (!allowed) {
    return (
      <EmptyState
        icon={<ShieldOff className="size-5" />}
        title="Ruxsat yo‘q"
        description="Bu bo‘limga kirish uchun ruxsatingiz yetarli emas. Kerak bo‘lsa administratorga murojaat qiling."
        action={
          <Button
            variant="secondary"
            onClick={() => {
              router.replace(ROUTES.dashboard);
            }}
          >
            Boshqaruv paneliga qaytish
          </Button>
        }
      />
    );
  }

  return <>{children}</>;
}
