import { API_TAGS, baseApi } from '@/shared/api';
import { readTokens } from '@/shared/lib/token-storage';
import type { AuthUser } from '@/entities/user';
import type {
  LoginSession,
  LoginSessionState,
  TokenPair,
  VerifyOtpPayload,
} from '../model/types';

/**
 * Auth endpoint'lari — backend `src/auth/auth.controller.ts` kontrakti.
 *
 * `POST /auth/refresh` bu yerda yo'q: u `shared/api/base-api` ichida
 * avtomatik ishlaydi (401 → refresh → so'rovni qaytadan yuborish).
 * `POST /auth/telegram/callback` ham yo'q — u faqat bot servisi uchun
 * (X-Bot-Secret bilan), frontend uni hech qachon chaqirmaydi.
 */
export const sessionApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Kirish sahifasi ochilganda: bo'sh sessiya + bot havolasi. */
    createLoginSession: build.mutation<LoginSession, void>({
      query: () => ({
        url: '/auth/login-session',
        method: 'POST',
      }),
    }),

    /** Foydalanuvchi qaysi qadamda ekanini kuzatish (polling). */
    getLoginSessionStatus: build.query<LoginSessionState, string>({
      query: (token) => `/auth/login-session/${encodeURIComponent(token)}`,
    }),

    verifyOtp: build.mutation<TokenPair, VerifyOtpPayload>({
      query: (body) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body,
      }),
    }),

    getMe: build.query<AuthUser, void>({
      query: () => '/auth/me',
      providesTags: [API_TAGS.Session],
    }),

    logout: build.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
        // Faqat shu qurilma sessiyasi yopiladi. Token berilmasa backend
        // foydalanuvchining barcha sessiyalarini bekor qiladi.
        body: { refreshToken: readTokens()?.refreshToken },
      }),
    }),
  }),
});

export const {
  useCreateLoginSessionMutation,
  useGetLoginSessionStatusQuery,
  useVerifyOtpMutation,
  useGetMeQuery,
  useLogoutMutation,
} = sessionApi;
