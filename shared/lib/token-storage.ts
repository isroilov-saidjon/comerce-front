/**
 * Token saqlash qatlami.
 *
 * Backend token juftligini JSON javobida qaytaradi (httpOnly cookie o'rnatmaydi),
 * shuning uchun ularni client tomonda saqlashdan boshqa iloj yo'q. Butun saqlash
 * mantig'i shu bitta modulda — backend cookie'ga o'tsa, faqat shu fayl o'zgaradi.
 */

const STORAGE_KEY = 'comerce.session';

export interface StoredTokens {
  accessToken: string;
  refreshToken: string;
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

/** React `useSyncExternalStore` uchun obuna (boshqa tab'lar ham hisobga olinadi). */
export function subscribeToTokens(listener: Listener): () => void {
  listeners.add(listener);

  if (isBrowser()) {
    window.addEventListener('storage', listener);
  }

  return () => {
    listeners.delete(listener);

    if (isBrowser()) {
      window.removeEventListener('storage', listener);
    }
  };
}

export function readTokens(): StoredTokens | null {
  if (!isBrowser()) return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof (parsed as StoredTokens).accessToken === 'string' &&
      typeof (parsed as StoredTokens).refreshToken === 'string'
    ) {
      return parsed as StoredTokens;
    }

    return null;
  } catch {
    // Buzilgan yozuv — sessiyasiz davom etamiz.
    return null;
  }
}

export function writeTokens(tokens: StoredTokens): void {
  if (!isBrowser()) return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
  } catch {
    // Kvota to'lgan yoki storage o'chirilgan — sessiya faqat xotirada qoladi.
  }

  notify();
}

export function clearTokens(): void {
  if (!isBrowser()) return;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // e'tiborsiz
  }

  notify();
}
