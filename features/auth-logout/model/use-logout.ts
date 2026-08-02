'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

import { sessionCleared, useLogoutMutation } from '@/entities/session';
import { baseApi } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { clearTokens } from '@/shared/lib/token-storage';
import { useAppDispatch } from '@/shared/store';

export function useLogout() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [logoutRequest, { isLoading }] = useLogoutMutation();

  const logout = useCallback(async () => {
    try {
      await logoutRequest().unwrap();
    } catch {
      // Server javob bermasa ham lokal sessiyani yopamiz — foydalanuvchi
      // "chiqdim" deb o'ylab, aslida ochiq qolib ketmasligi kerak.
    }

    clearTokens();
    dispatch(sessionCleared());
    // Keshdagi ma'lumot keyingi foydalanuvchiga ko'rinib qolmasligi uchun.
    dispatch(baseApi.util.resetApiState());
    router.replace(ROUTES.login);
  }, [dispatch, logoutRequest, router]);

  return { logout, isLoading };
}
