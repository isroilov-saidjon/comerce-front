'use client';

import { useCallback, useEffect, useRef } from 'react';

import {
  LOGIN_SESSION_STATUS,
  useCreateLoginSessionMutation,
  useGetLoginSessionStatusQuery,
  useSession,
} from '@/entities/session';
import { getApiErrorStatus } from '@/shared/api';
import { useNow } from '@/shared/lib/use-now';
import {
  clearLoginSession,
  useStoredLoginSession,
  writeLoginSession,
} from './login-session-storage';

/** Foydalanuvchi botda ish qilayotgan paytda tez-tez tekshiramiz. */
const ACTIVE_POLL_MS = 2000;

/** Kod kelgach faqat muddat tugashini kuzatish yetarli. */
const IDLE_POLL_MS = 10_000;

/**
 * Kirish oqimini boshqaradi:
 * sahifa ochiladi → sessiya yaratiladi → bot havolasi ko'rsatiladi →
 * holat kuzatiladi (botga o'tdi → raqam ulashdi → kod yuborildi).
 */
export function useLoginSession() {
  const stored = useStoredLoginSession();
  const { isAuthenticated } = useSession();
  const [createSession, createState] = useCreateLoginSessionMutation();

  // StrictMode'da effekt ikki marta ishlaydi — ikkita sessiya yaratilmasligi
  // uchun bayroq (state emas: qayta render kerak emas).
  const creatingRef = useRef(false);

  useEffect(() => {
    // Kirish muvaffaqiyatli tugagach saqlangan sessiya tozalanadi — o'sha
    // render'da bu effekt yangi sessiya yaratib yubormasligi kerak. Allaqachon
    // login qilgan foydalanuvchi /login'ga kirsa ham bekorga so'rov ketmaydi.
    if (stored || creatingRef.current || isAuthenticated) return;

    creatingRef.current = true;

    createSession()
      .unwrap()
      .then((session) => {
        writeLoginSession({ token: session.token, botUrl: session.botUrl });
      })
      .catch(() => {
        // Xato `createState.error`da — UI uni ko'rsatadi.
      })
      .finally(() => {
        creatingRef.current = false;
      });
  }, [stored, createSession, isAuthenticated]);

  const token = stored?.token ?? null;

  const statusQuery = useGetLoginSessionStatusQuery(token ?? '', {
    skip: !token,
  });

  const status = statusQuery.data?.status ?? LOGIN_SESSION_STATUS.WAITING_BOT;

  // 404 — sessiya eskirgan yoki allaqachon ishlatilgan.
  const isExpired = getApiErrorStatus(statusQuery.error) === 404;

  const isDone =
    status === LOGIN_SESSION_STATUS.OTP_SENT ||
    status === LOGIN_SESSION_STATUS.CONSUMED;

  // Bir xil argumentli ikkinchi obuna: kesh yozuvi o'sha-o'sha, faqat polling
  // qo'shiladi. Shu tarzda interval'ni state'da saqlash kerak emas.
  useGetLoginSessionStatusQuery(token ?? '', {
    skip: !token || isExpired,
    pollingInterval: isDone ? IDLE_POLL_MS : ACTIVE_POLL_MS,
  });

  const now = useNow(1000);
  const secondsLeft =
    statusQuery.data && statusQuery.fulfilledTimeStamp
      ? Math.max(
          0,
          Math.round(
            (statusQuery.fulfilledTimeStamp +
              statusQuery.data.expiresIn * 1000 -
              now) /
              1000,
          ),
        )
      : null;

  const restart = useCallback(() => {
    clearLoginSession();
  }, []);

  return {
    token,
    botUrl: stored?.botUrl ?? null,
    status,
    /** Backend tayyorlab bergan matn — sayt qadam nomlarini o'zi o'ylab topmaydi. */
    message: statusQuery.data?.message ?? null,
    secondsLeft,
    isExpired,
    isPreparing: !token && !createState.isError,
    createError: createState.error,
    restart,
  };
}
