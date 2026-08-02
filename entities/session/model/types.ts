import type { AuthUser } from '@/entities/user';

/**
 * `initializing` — saqlangan token bor-yo'qligi va `GET /auth/me` natijasi
 * hali ma'lum emas. Bu holatda hech qanday sahifa yoki redirect
 * ko'rsatilmaydi, aks holda foydalanuvchi har yangilashda login sahifasini
 * bir zumga ko'rib qoladi.
 */
export type SessionStatus = 'initializing' | 'authenticated' | 'anonymous';

export interface SessionState {
  status: SessionStatus;
  user: AuthUser | null;
}

/** Backend `TokenPairDto`. */
export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: AuthUser;
}

/**
 * Kirish sessiyasining qadamlari (backend `LoginSessionStatus`).
 *
 * WAITING_BOT → WAITING_PHONE → OTP_SENT → CONSUMED
 * Foydalanuvchi hali tasdiqlanmagan bo'lsa: → WAITING_APPROVAL
 */
export const LOGIN_SESSION_STATUS = {
  WAITING_BOT: 'WAITING_BOT',
  WAITING_PHONE: 'WAITING_PHONE',
  WAITING_APPROVAL: 'WAITING_APPROVAL',
  OTP_SENT: 'OTP_SENT',
  CONSUMED: 'CONSUMED',
} as const;

export type LoginSessionStatus =
  (typeof LOGIN_SESSION_STATUS)[keyof typeof LOGIN_SESSION_STATUS];

/** Backend `LoginSessionDto` — `POST /auth/login-session` javobi. */
export interface LoginSession {
  token: string;
  /** Backend `TELEGRAM_BOT_USERNAME` sozlanmagan bo'lsa `null`. */
  botUrl: string | null;
  status: LoginSessionStatus;
  expiresIn: number;
}

/** Backend `LoginSessionStatusDto` — polling javobi. */
export interface LoginSessionState {
  status: LoginSessionStatus;
  /** Saytda ko'rsatish uchun tayyor matn — backend beradi. */
  message: string;
  expiresIn: number;
}

/** Backend `VerifyOtpDto`. */
export interface VerifyOtpPayload {
  sessionToken: string;
  code: string;
}
