'use client';

import { useMemo } from 'react';

import { hasAllPermissions, hasAnyPermission } from '@/entities/user';
import { useAppSelector } from '@/shared/store';
import {
  selectCurrentUser,
  selectPermissions,
  selectSessionStatus,
} from './selectors';

export function useSession() {
  const status = useAppSelector(selectSessionStatus);
  const user = useAppSelector(selectCurrentUser);

  return {
    status,
    user,
    isAuthenticated: status === 'authenticated',
    isResolved: status !== 'initializing',
  };
}

/**
 * Permission tekshiruvi.
 *
 * `mode: 'all'` — backend `@RequirePermission(...)` bilan bir xil (AND).
 * `mode: 'any'` — navigatsiya kabi joylar uchun (bo'limga kirishga bitta
 * ruxsat yetsa ham ko'rsatiladi).
 */
export function useCan(
  required: string | readonly string[],
  mode: 'all' | 'any' = 'all',
): boolean {
  const granted = useAppSelector(selectPermissions);

  return useMemo(() => {
    const codes = typeof required === 'string' ? [required] : required;

    return mode === 'all'
      ? hasAllPermissions(granted, codes)
      : hasAnyPermission(granted, codes);
  }, [granted, required, mode]);
}
