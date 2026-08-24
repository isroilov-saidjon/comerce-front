'use client';

import {
  ACTIVE_EXPORT_STATUSES,
  useGetExportQuery,
} from '@/entities/uzum-export';

/**
 * Eksport job'i asinxron ishlaydi — tugamaguncha holat so'ralib turadi.
 *
 * Tugagach polling to'xtaydi: `pollingInterval` faqat faol holatda beriladi.
 */
export function useExportDetail(exportId: string) {
  const query = useGetExportQuery(exportId);

  const isActive = query.data
    ? ACTIVE_EXPORT_STATUSES.includes(query.data.status)
    : false;

  useGetExportQuery(exportId, {
    skip: !isActive,
    pollingInterval: 3000,
  });

  return { query, detail: query.data, isActive };
}
