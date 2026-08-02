'use client';

import { useSyncExternalStore } from 'react';

import { readTokens, subscribeToTokens } from './token-storage';

/**
 * Saqlangan sessiya bor-yo'qligi.
 *
 * localStorage React'dan tashqaridagi manba — uni effekt orqali state'ga
 * ko'chirish o'rniga `useSyncExternalStore` bilan o'qiymiz. Server'da
 * har doim `false`, shuning uchun SSR va hydration mos keladi.
 */
export function useHasStoredTokens(): boolean {
  return useSyncExternalStore(
    subscribeToTokens,
    () => readTokens() !== null,
    () => false,
  );
}
