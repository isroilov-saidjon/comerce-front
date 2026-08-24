'use client';

import { RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

import { useSyncSellerProductsMutation } from '@/entities/uzum-seller';
import { getApiErrorMessage } from '@/shared/api';
import { Button } from '@/shared/ui';

/**
 * Uzum'dagi SKU'larni kartochkalarga bog'laydi.
 *
 * Bu Uzum'da hech narsani o'zgartirmaydi — faqat o'qiydi va topilganini
 * `PUBLISHED` deb belgilaydi, shuning uchun tasdiq talab qilinmaydi.
 */
export function SyncUzumButton({ disabled = false }: { disabled?: boolean }) {
  const [sync, { isLoading }] = useSyncSellerProductsMutation();

  async function run() {
    try {
      const result = await sync().unwrap();

      if (result.notice) {
        toast.warning(result.notice);
        return;
      }

      toast.success(
        `${result.matchedSkus}/${result.checkedSkus} SKU moslashdi · ` +
          `${result.publishedProducts} ta kartochka Uzum’da topildi`,
      );
    } catch (caught) {
      toast.error(getApiErrorMessage(caught as never));
    }
  }

  return (
    <Button
      variant="outline"
      disabled={disabled}
      loading={isLoading}
      onClick={() => void run()}
    >
      {isLoading ? null : <RefreshCw />}
      Uzum bilan sinxronlash
    </Button>
  );
}
