'use client';

import type { ReactNode } from 'react';

import { useCan } from '../model/use-session';

/**
 * Ruxsatga qarab UI ko'rsatish/yashirish.
 *
 * PRD 6-bo'lim: ruxsati yo'q foydalanuvchi tegishli tugma/sahifani umuman
 * ko'rmaydi. Bu **himoya emas**, UX qatlami — backend baribir 403 qaytaradi.
 */
export function Can({
  permission,
  mode = 'all',
  fallback = null,
  children,
}: {
  permission: string | readonly string[];
  mode?: 'all' | 'any';
  fallback?: ReactNode;
  children: ReactNode;
}) {
  const allowed = useCan(permission, mode);

  return <>{allowed ? children : fallback}</>;
}
