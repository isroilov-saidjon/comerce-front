'use client';

import { Download } from 'lucide-react';
import { toast } from 'sonner';

import { useLazyGetExportDownloadUrlQuery } from '@/entities/uzum-export';
import { getApiErrorMessage } from '@/shared/api';
import { Button } from '@/shared/ui';

/**
 * Tayyor `.xlsm` faylni yuklab olish.
 *
 * Havola muddatli va har chaqiruvda qaytadan quriladi, shuning uchun u
 * oldindan olinmaydi — foydalanuvchi bosgandan keyin so'raladi va darhol
 * ochiladi.
 */
export function DownloadExportButton({
  exportId,
  size = 'default',
}: {
  exportId: string;
  size?: 'default' | 'sm' | 'lg';
}) {
  const [fetchUrl, { isFetching }] = useLazyGetExportDownloadUrlQuery();

  async function run() {
    try {
      const link = await fetchUrl(exportId).unwrap();

      // Yangi tabda ochiladi: brauzer faylni saqlash oynasini o'zi beradi.
      window.open(link.url, '_blank', 'noopener,noreferrer');
    } catch (caught) {
      toast.error(getApiErrorMessage(caught as never));
    }
  }

  return (
    <Button size={size} loading={isFetching} onClick={() => void run()}>
      {isFetching ? null : <Download />}
      Faylni yuklab olish
    </Button>
  );
}
