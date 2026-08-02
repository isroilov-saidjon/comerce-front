'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * localStorage'da saqlanadigan boolean bayroq (masalan, yon panel yig'ilganmi).
 *
 * `useSyncExternalStore` ishlatiladi — localStorage React'dan tashqaridagi
 * manba, uni effekt ichida state'ga ko'chirish o'rniga to'g'ridan-to'g'ri
 * o'qiymiz. Server render'da har doim `false`, shuning uchun hydration
 * mos keladi.
 */

type Listener = () => void;

const listenersByKey = new Map<string, Set<Listener>>();

function listenersFor(key: string): Set<Listener> {
  let listeners = listenersByKey.get(key);

  if (!listeners) {
    listeners = new Set();
    listenersByKey.set(key, listeners);
  }

  return listeners;
}

function readFlag(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeFlag(key: string, value: boolean): void {
  try {
    window.localStorage.setItem(key, value ? '1' : '0');
  } catch {
    // Kvota to'lgan yoki storage o'chirilgan — bayroq faqat shu sessiyada qoladi.
  }

  listenersFor(key).forEach((listener) => {
    listener();
  });
}

export function usePersistedFlag(
  key: string,
): [boolean, (value: boolean) => void] {
  const subscribe = useCallback(
    (onStoreChange: Listener) => {
      const listeners = listenersFor(key);
      listeners.add(onStoreChange);

      // Boshqa tab'da o'zgarsa ham yangilanadi.
      window.addEventListener('storage', onStoreChange);

      return () => {
        listeners.delete(onStoreChange);
        window.removeEventListener('storage', onStoreChange);
      };
    },
    [key],
  );

  const value = useSyncExternalStore(
    subscribe,
    () => readFlag(key),
    () => false,
  );

  const setValue = useCallback(
    (next: boolean) => {
      writeFlag(key, next);
    },
    [key],
  );

  return [value, setValue];
}
