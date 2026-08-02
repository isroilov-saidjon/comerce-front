/**
 * Muhit o'zgaruvchilari — faqat `NEXT_PUBLIC_*` (client'ga chiqadi).
 *
 * Bu yerda hech qachon maxfiy kalit bo'lmaydi: Uzum tokeni, AI kalitlari va
 * backend shifrlash siri faqat backend repo'sida (`comerce-backend/.env`).
 *
 * Telegram bot havolasi ham bu yerda emas — uni backend `POST
 * /auth/login-session` javobida `botUrl` sifatida beradi (havolada sessiya
 * tokeni bo'lgani uchun uni faqat backend qura oladi).
 */

const rawApiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export const env = {
  /** Backend REST API ildizi. Backend `app.setGlobalPrefix('api')` qiladi. */
  apiBaseUrl: `${rawApiUrl.replace(/\/+$/, '')}/api`,
} as const;
