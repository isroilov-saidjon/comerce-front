'use client';

import { useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';

import { makeStore } from '@/shared/store/root-store';

/**
 * Store har bir so'rov uchun bir marta yaratiladi.
 *
 * Modul darajasidagi yagona store SSR'da so'rovlar orasida holat oqib
 * ketishiga olib keladi — shuning uchun `useState`ning "lazy initializer"i
 * ichida (u faqat birinchi render'da chaqiriladi).
 */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);

  return <Provider store={store}>{children}</Provider>;
}
