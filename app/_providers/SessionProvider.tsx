'use client';

import { useEffect, type ReactNode } from 'react';

import {
  sessionCleared,
  sessionEstablished,
  useGetMeQuery,
} from '@/entities/session';
import { onSessionExpired } from '@/shared/api';
import { clearTokens } from '@/shared/lib/token-storage';
import { useHasStoredTokens } from '@/shared/lib/use-has-stored-tokens';
import { useAppDispatch } from '@/shared/store';

/**
 * Sessiyani tiklaydi: saqlangan token bo'lsa `GET /auth/me` chaqiriladi.
 *
 * Nima uchun har safar `/auth/me`: backend ruxsatlarni har so'rovda DB'dan
 * o'qiydi — admin ruxsatni olib qo'ysa, u darhol kuchga kirishi kerak.
 * Token ichidagi eski ro'yxatga tayanmaymiz.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const hasTokens = useHasStoredTokens();

  const { data, error } = useGetMeQuery(undefined, { skip: !hasTokens });

  useEffect(() => {
    if (!hasTokens) {
      dispatch(sessionCleared());
    }
  }, [hasTokens, dispatch]);

  // Refresh ham muvaffaqiyatsiz bo'lganda API qatlami shu signalni yuboradi.
  useEffect(
    () =>
      onSessionExpired(() => {
        dispatch(sessionCleared());
      }),
    [dispatch],
  );

  useEffect(() => {
    if (data) dispatch(sessionEstablished(data));
  }, [data, dispatch]);

  useEffect(() => {
    if (!error) return;

    // 401 bo'lsa base query allaqachon refresh'ni sinab ko'rgan — bu yerga
    // yetib kelgan xato sessiya tiklanmasligini bildiradi.
    clearTokens();
    dispatch(sessionCleared());
  }, [error, dispatch]);

  return <>{children}</>;
}
