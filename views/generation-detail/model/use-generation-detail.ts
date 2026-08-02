'use client';

import {
  ACTIVE_GENERATION_STATUSES,
  GENERATION_IMAGE_STATUS,
  useGetGenerationRequestQuery,
} from '@/entities/generation';

/** PRD 3-bo'lim: holat 2 soniyalik interval bilan yangilanadi. */
const POLL_INTERVAL_MS = 2000;

export function useGenerationDetail(requestId: string) {
  const query = useGetGenerationRequestQuery(requestId, { skip: !requestId });

  const isActive = query.data
    ? ACTIVE_GENERATION_STATUSES.includes(query.data.status)
    : false;

  // Bir xil argumentli ikkinchi obuna — kesh yozuvi o'sha-o'sha, faqat faol
  // holatda polling qo'shiladi (interval'ni state'da saqlash kerak emas).
  useGetGenerationRequestQuery(requestId, {
    skip: !requestId || !isActive,
    pollingInterval: POLL_INTERVAL_MS,
  });

  const images = query.data?.images ?? [];

  const completed = images.filter(
    (image) => image.status === GENERATION_IMAGE_STATUS.COMPLETED,
  ).length;
  const failed = images.filter(
    (image) => image.status === GENERATION_IMAGE_STATUS.FAILED,
  ).length;

  return {
    query,
    detail: query.data,
    isActive,
    progress: {
      completed,
      failed,
      total: images.length,
      /** Yakunlangan (tayyor yoki xato) — progress indikatori uchun. */
      settled: completed + failed,
    },
  };
}
