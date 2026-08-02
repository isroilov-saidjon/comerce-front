import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

/** NestJS `HttpException` javobining odatiy shakli. */
interface NestErrorBody {
  statusCode?: number;
  message?: string | string[];
  error?: string;
}

export type ApiError = FetchBaseQueryError | SerializedError | undefined;

function isFetchBaseQueryError(error: unknown): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error;
}

/** HTTP status kodi (agar javob serverdan kelgan bo'lsa). */
export function getApiErrorStatus(error: ApiError): number | null {
  if (!isFetchBaseQueryError(error)) return null;

  return typeof error.status === 'number' ? error.status : null;
}

/**
 * Foydalanuvchiga ko'rsatish uchun tushunarli xabar.
 *
 * PRD 5-bo'lim: foydalanuvchiga texnik xato emas, tushunarli matn ko'rsatiladi —
 * shuning uchun tarmoq/parse xatolari umumiy matnga aylantiriladi.
 */
export function getApiErrorMessage(
  error: ApiError,
  fallback = 'Kutilmagan xatolik yuz berdi. Birozdan so‘ng qayta urinib ko‘ring.',
): string {
  if (!error) return fallback;

  if (isFetchBaseQueryError(error)) {
    if (error.status === 'FETCH_ERROR') {
      return 'Serverga ulanib bo‘lmadi. Internet aloqangizni tekshiring.';
    }

    if (error.status === 'TIMEOUT_ERROR') {
      return 'So‘rov juda uzoq davom etdi. Qayta urinib ko‘ring.';
    }

    if (error.status === 'PARSING_ERROR' || error.status === 'CUSTOM_ERROR') {
      return fallback;
    }

    const body = error.data as NestErrorBody | string | undefined;

    if (typeof body === 'string' && body.trim()) return body;

    if (body && typeof body === 'object') {
      const { message } = body;

      if (Array.isArray(message) && message.length > 0) return message.join('. ');
      if (typeof message === 'string' && message.trim()) return message;
    }

    if (error.status === 403) {
      return 'Ushbu amal uchun ruxsatingiz yo‘q.';
    }

    if (error.status >= 500) {
      return 'Serverda xatolik. Birozdan so‘ng qayta urinib ko‘ring.';
    }
  }

  return fallback;
}
