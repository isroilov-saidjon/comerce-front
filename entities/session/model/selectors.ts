import { createSelector } from '@reduxjs/toolkit';

import { hasAllPermissions, hasAnyPermission } from '@/entities/user';
import type { SessionState } from './types';

/**
 * Store shakli bilan bog'liq minimal tip.
 *
 * `RootState`ni to'g'ridan-to'g'ri import qilish entities → shared/store
 * yo'nalishida aylanma bog'liqlik yasaydi; shuning uchun selektorlar faqat
 * o'zlariga kerak bo'lgan bo'lakni talab qiladi.
 */
interface WithSession {
  session: SessionState;
}

export const selectSessionStatus = (state: WithSession) => state.session.status;

export const selectCurrentUser = (state: WithSession) => state.session.user;

export const selectIsAuthenticated = (state: WithSession) =>
  state.session.status === 'authenticated';

export const selectIsSessionResolved = (state: WithSession) =>
  state.session.status !== 'initializing';

const EMPTY_PERMISSIONS: string[] = [];

export const selectPermissions = createSelector(
  selectCurrentUser,
  (user): string[] => user?.permissions ?? EMPTY_PERMISSIONS,
);

export const makeSelectCanAny = (required: readonly string[]) =>
  createSelector(selectPermissions, (granted) =>
    hasAnyPermission(granted, required),
  );

export const makeSelectCanAll = (required: readonly string[]) =>
  createSelector(selectPermissions, (granted) =>
    hasAllPermissions(granted, required),
  );
