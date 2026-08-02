import { z } from 'zod';

/**
 * Backend `VerifyOtpDto` bilan bir xil qoida.
 *
 * `sessionToken` foydalanuvchi kiritadigan maydon emas — u
 * `POST /auth/login-session`dan keladi, shuning uchun bu yerda faqat kod
 * tekshiriladi. Validatsiya **UX uchun**; haqiqiy tekshiruv backend'da.
 */
export const otpCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, 'Kod 6 xonali son bo‘lishi kerak');

export const OTP_CODE_LENGTH = 6;
