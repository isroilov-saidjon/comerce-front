'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Hisob yo'nalishi.
 *
 * `sell` — tannarx ma'lum, sotuv narxi qidiriladi (to'g'ri yo'nalish).
 * `cost` — sotuv narxi ma'lum, tannarx qidiriladi (teskari yo'nalish).
 */
export type CalculatorMode = 'sell' | 'cost';

const MODES: readonly CalculatorMode[] = ['sell', 'cost'];

/**
 * Kalkulyator formasi holati.
 *
 * Qiymatlar satr sifatida saqlanadi — input bo'sh bo'lishi ham mumkin
 * (`'0'` emas, `''`), aks holda foydalanuvchi maydonni tozalay olmaydi.
 *
 * Ikkala rejim bitta forma ustida ishlaydi: foyda, xarajatlar va foizlar
 * umumiy, faqat `cost` va `sell` maydonlaridan biri kiritiladi, ikkinchisi
 * hisoblanadi. Shunda rejimni almashtirganda kiritilgan ma'lumot yo'qolmaydi.
 */
export interface CalculatorForm {
  mode: CalculatorMode;
  cost: string;
  sell: string;
  profit: string;
  packaging: string;
  logistics: string;
  commission: string;
  misc: string;
  marketing: string;
  tax: string;
}

/** Satr maydonlar — `mode`dan farqli, ular erkin matn sifatida tiklanadi. */
export type CalculatorField = Exclude<keyof CalculatorForm, 'mode'>;

/**
 * Sukut qiymatlari — `kundalik` loyihasidagi kalkulyator bilan bir xil
 * (u yerda marketplace sozlamasi bo'lmaganda ishlatiladigan qiymatlar).
 */
export const DEFAULT_FORM: Readonly<CalculatorForm> = Object.freeze({
  mode: 'sell' as CalculatorMode,
  cost: '',
  sell: '',
  profit: '',
  packaging: '2500',
  logistics: '8000',
  commission: '20',
  misc: '2',
  marketing: '2',
  tax: '1',
});

const STORAGE_KEY = 'comerce.priceCalculator';

/**
 * Holat modul darajasida saqlanadi, localStorage esa faqat nusxa.
 *
 * Nima uchun shunday: localStorage o'chirilgan yoki to'lgan bo'lsa ham
 * forma ishlashda davom etadi. Agar yagona manba localStorage bo'lganida,
 * yozish muvaffaqiyatsiz bo'lishi maydonlarni "muzlatib" qo'yardi.
 */
let state: CalculatorForm | null = null;

const listeners = new Set<() => void>();

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

function readFromStorage(): CalculatorForm {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_FORM };

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return { ...DEFAULT_FORM };
    }

    // Faqat ma'lum maydonlar va faqat satrlar olinadi — eski yoki buzilgan
    // yozuv formani sindirmasligi kerak.
    const source = parsed as Record<string, unknown>;
    const restored: CalculatorForm = { ...DEFAULT_FORM };

    for (const key of Object.keys(DEFAULT_FORM) as (keyof CalculatorForm)[]) {
      if (key === 'mode') continue;

      const value = source[key];
      if (typeof value === 'string') restored[key] = value;
    }

    // `mode` — cheklangan qiymatlar to'plami, shuning uchun alohida.
    if (MODES.includes(source.mode as CalculatorMode)) {
      restored.mode = source.mode as CalculatorMode;
    }

    return restored;
  } catch {
    return { ...DEFAULT_FORM };
  }
}

function persist(form: CalculatorForm): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  } catch {
    // Saqlanmadi — holat baribir xotirada, forma ishlayveradi.
  }
}

function getSnapshot(): CalculatorForm {
  state ??= readFromStorage();

  return state;
}

/** SSR'da localStorage yo'q — server har doim sukut qiymatlarini beradi. */
function getServerSnapshot(): CalculatorForm {
  return DEFAULT_FORM;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function update(changes: Partial<CalculatorForm>): void {
  if (!isBrowser()) return;

  state = { ...getSnapshot(), ...changes };
  persist(state);
  listeners.forEach((listener) => {
    listener();
  });
}

export function useCalculatorForm(): {
  form: CalculatorForm;
  setField: (key: CalculatorField, value: string) => void;
  setMode: (mode: CalculatorMode) => void;
  reset: () => void;
} {
  const form = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setField = useCallback((key: CalculatorField, value: string) => {
    update({ [key]: value });
  }, []);

  const setMode = useCallback((mode: CalculatorMode) => {
    update({ mode });
  }, []);

  /** Tozalash rejimni saqlab qoladi — foydalanuvchi shu yerda ishlayapti. */
  const reset = useCallback(() => {
    update({ ...DEFAULT_FORM, mode: getSnapshot().mode });
  }, []);

  return { form, setField, setMode, reset };
}
