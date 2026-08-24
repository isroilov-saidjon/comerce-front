import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';

import { env } from '@/shared/config/env';
import {
  clearTokens,
  readTokens,
  writeTokens,
} from '@/shared/lib/token-storage';
import { emitSessionExpired } from './session-events';

/**
 * Backend bilan yagona aloqa qatlami.
 *
 * Qat'iy qoida (AGENTS.md 1): hech bir komponent to'g'ridan-to'g'ri boshqa
 * manzilga `fetch` qilmaydi — barcha so'rovlar shu `baseApi` orqali o'tadi.
 * Endpoint'lar `injectEndpoints` bilan entities/features qatlamlarida
 * qo'shiladi, shunda API modul bo'yicha bo'linadi.
 */

const rawBaseQuery = fetchBaseQuery({
  baseUrl: env.apiBaseUrl,
  prepareHeaders: (headers) => {
    const tokens = readTokens();

    if (tokens) {
      headers.set('Authorization', `Bearer ${tokens.accessToken}`);
    }

    return headers;
  },
});

/**
 * Bir vaqtda kelgan bir nechta 401 bitta refresh chaqiruvini kutadi —
 * aks holda backend token rotatsiyasi tufayli butun sessiya oilasi
 * bekor qilinishi mumkin (qayta ishlatilgan refresh token = hujum belgisi).
 */
let refreshPromise: Promise<boolean> | null = null;

async function requestTokenRefresh(): Promise<boolean> {
  const tokens = readTokens();
  if (!tokens) return false;

  try {
    const response = await fetch(`${env.apiBaseUrl}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: tokens.refreshToken }),
    });

    if (!response.ok) return false;

    const data = (await response.json()) as {
      accessToken?: string;
      refreshToken?: string;
    };

    if (!data.accessToken || !data.refreshToken) return false;

    writeTokens({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });

    return true;
  } catch {
    return false;
  }
}

function refreshOnce(): Promise<boolean> {
  refreshPromise ??= requestTokenRefresh().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401) return result;

  // Sessiya umuman yo'q (masalan, login sahifasidagi noto'g'ri OTP) —
  // bu yerda yangilanadigan narsa yo'q, xato o'z holicha qaytadi.
  if (!readTokens()) return result;

  const refreshed = await refreshOnce();

  if (!refreshed) {
    clearTokens();
    emitSessionExpired();

    return result;
  }

  return rawBaseQuery(args, api, extraOptions);
};

export const API_TAGS = {
  Session: 'Session',
  User: 'User',
  PermissionGroup: 'PermissionGroup',
  PermissionCode: 'PermissionCode',
  GenerationRequest: 'GenerationRequest',
  Category: 'Category',
  Style: 'Style',
  Product: 'Product',
  UzumExport: 'UzumExport',
  UzumSeller: 'UzumSeller',
} as const;

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: Object.values(API_TAGS),
  endpoints: () => ({}),
});
