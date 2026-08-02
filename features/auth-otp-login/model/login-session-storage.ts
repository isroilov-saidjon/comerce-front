'use client';

import { useSyncExternalStore } from 'react';

/**
 * Kirish sessiyasi tokeni (`POST /auth/login-session` qaytargan).
 *
 * `sessionStorage` yetarli: token faqat shu tab'dagi kirish oqimi uchun
 * kerak va 15 daqiqada eskiradi. `botUrl` ham shu yerda — sahifa yangilansa
 * havolani qaytadan so'ramaslik uchun.
 */

const STORAGE_KEY = 'comerce.loginSession';

export interface StoredLoginSession {
  token: string;
  botUrl: string | null;
}

type Listener = () => void;

const listeners = new Set<Listener>();

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

function notify(): void {
  listeners.forEach((listener) => {
    listener();
  });
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

/**
 * Snapshot bir xil qiymat uchun bir xil obyekt qaytarishi shart — aks holda
 * `useSyncExternalStore` cheksiz qayta render qiladi.
 */
let cachedRaw: string | null = null;
let cachedValue: StoredLoginSession | null = null;

function readLoginSession(): StoredLoginSession | null {
  if (!isBrowser()) return null;

  let raw: string | null = null;

  try {
    raw = window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }

  if (raw === cachedRaw) return cachedValue;

  cachedRaw = raw;
  cachedValue = null;

  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw);

      if (
        typeof parsed === 'object' &&
        parsed !== null &&
        typeof (parsed as StoredLoginSession).token === 'string'
      ) {
        cachedValue = parsed as StoredLoginSession;
      }
    } catch {
      cachedValue = null;
    }
  }

  return cachedValue;
}

export function writeLoginSession(session: StoredLoginSession): void {
  if (!isBrowser()) return;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage o'chirilgan — oqim baribir davom etadi, faqat sahifa
    // yangilanganda yangi sessiya olinadi.
  }

  notify();
}

export function clearLoginSession(): void {
  if (!isBrowser()) return;

  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // e'tiborsiz
  }

  notify();
}

export function useStoredLoginSession(): StoredLoginSession | null {
  return useSyncExternalStore(subscribe, readLoginSession, () => null);
}
