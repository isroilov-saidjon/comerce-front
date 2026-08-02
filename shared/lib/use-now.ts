'use client';

import { useEffect, useState } from 'react';

/**
 * Har `intervalMs`da yangilanadigan joriy vaqt — sanoq (countdown) uchun.
 *
 * Muddatni state'da saqlab, uni serverdan kelgan qiymat bilan solishtirib
 * turish o'rniga, "hozir"ni tiklab turamiz va qolgan vaqt render paytida
 * hisoblanadi.
 */
export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(Date.now());
    }, intervalMs);

    return () => {
      window.clearInterval(id);
    };
  }, [intervalMs]);

  return now;
}
