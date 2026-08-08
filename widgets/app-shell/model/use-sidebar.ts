'use client';

import { usePathname } from 'next/navigation';
import { useCallback } from 'react';

import { usePersistedFlag } from '@/shared/lib/persisted-flag';
import { NAV_GROUPS } from '@/widgets/sidebar';

const COLLAPSED_KEY = 'comerce.sidebarCollapsed';

export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = usePersistedFlag(COLLAPSED_KEY);

  const toggle = useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed, setCollapsed]);

  return { collapsed, toggle };
}

/** Joriy sahifa sarlavhasi — navigatsiya ro'yxatidan olinadi. */
export function useCurrentPageTitle(fallback = 'Comerce'): string {
  const pathname = usePathname() ?? '';

  const match = NAV_GROUPS.flatMap((group) => group.items)
    .filter(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    )
    // Eng aniq (eng uzun) moslik.
    .sort((a, b) => b.href.length - a.href.length)[0];

  return match?.label ?? fallback;
}
