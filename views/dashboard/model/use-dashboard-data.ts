'use client';

import {
  ACTIVE_GENERATION_STATUSES,
  GENERATION_STATUS,
  useListGenerationRequestsQuery,
} from '@/entities/generation';
import { useCan } from '@/entities/session';
import { PERMISSIONS } from '@/entities/user';

const RECENT_TAKE = 6;

/** Navbatda/ishlanayotgan job bo'lsa ro'yxat o'zi yangilanadi. */
const POLL_INTERVAL_MS = 5000;

const RECENT_ARGS = { take: RECENT_TAKE } as const;
const PROCESSING_ARGS = {
  take: 1,
  status: GENERATION_STATUS.PROCESSING,
} as const;

/**
 * Boshqaruv paneli ma'lumotlari.
 *
 * Statistika `total` maydoni orqali olinadi: holat bo'yicha filtrlangan
 * `take: 1` so'rov butun ro'yxatni tortmasdan sanoqni qaytaradi.
 */
export function useDashboardData() {
  const canViewGenerations = useCan(PERMISSIONS.GENERATION_RUN);
  const skip = !canViewGenerations;

  const recent = useListGenerationRequestsQuery(RECENT_ARGS, { skip });

  const hasActive = (recent.data?.items ?? []).some((item) =>
    ACTIVE_GENERATION_STATUSES.includes(item.status),
  );

  // Bir xil argumentli ikkinchi obuna — kesh yozuvi o'sha-o'sha, faqat faol
  // job bo'lgan vaqtda polling qo'shiladi. Shu tarzda interval'ni state'da
  // saqlash va effekt orqali yangilash kerak emas.
  useListGenerationRequestsQuery(RECENT_ARGS, {
    skip: skip || !hasActive,
    pollingInterval: POLL_INTERVAL_MS,
  });

  const processing = useListGenerationRequestsQuery(PROCESSING_ARGS, {
    skip,
    pollingInterval: hasActive ? POLL_INTERVAL_MS : 0,
  });
  const completed = useListGenerationRequestsQuery(
    { take: 1, status: GENERATION_STATUS.COMPLETED },
    { skip },
  );
  const failed = useListGenerationRequestsQuery(
    { take: 1, status: GENERATION_STATUS.FAILED },
    { skip },
  );

  return {
    canViewGenerations,
    recent,
    isLive: hasActive,
    stats: {
      total: recent.data?.total ?? 0,
      processing: processing.data?.total ?? 0,
      completed: completed.data?.total ?? 0,
      failed: failed.data?.total ?? 0,
      isLoading:
        recent.isLoading ||
        processing.isLoading ||
        completed.isLoading ||
        failed.isLoading,
    },
  };
}
