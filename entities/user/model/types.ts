/** Backend `UserStatus` enum'i (Prisma). */
export const USER_STATUS = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  BLOCKED: 'BLOCKED',
} as const;

export type UserStatus = (typeof USER_STATUS)[keyof typeof USER_STATUS];

/** Backend `AuthUserDto` — `GET /api/auth/me` javobi. */
export interface AuthUser {
  id: string;
  telegramId: string;
  telegramUsername: string | null;
  name: string | null;
  status: UserStatus;
  /** Amaldagi ruxsatlar; `*` bo'lsa — barchasi. */
  permissions: string[];
}

/** Foydalanuvchiga ko'rsatiladigan ism (fallback zanjiri bilan). */
export function displayName(user: Pick<AuthUser, 'name' | 'telegramUsername'>): string {
  return user.name?.trim() || user.telegramUsername?.trim() || 'Foydalanuvchi';
}
