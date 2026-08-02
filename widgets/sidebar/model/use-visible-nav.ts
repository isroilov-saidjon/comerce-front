'use client';

import { useMemo } from 'react';

import { selectPermissions } from '@/entities/session';
import { hasAnyPermission } from '@/entities/user';
import { useAppSelector } from '@/shared/store';
import { NAV_GROUPS, type NavGroup } from './nav-items';

/**
 * Foydalanuvchining ruxsatlariga qarab filtrlangan navigatsiya.
 * Bo'sh qolgan guruh butunlay tushib qoladi.
 */
export function useVisibleNav(): NavGroup[] {
  const granted = useAppSelector(selectPermissions);

  return useMemo(
    () =>
      NAV_GROUPS.map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          hasAnyPermission(granted, item.permissions ?? []),
        ),
      })).filter((group) => group.items.length > 0),
    [granted],
  );
}
