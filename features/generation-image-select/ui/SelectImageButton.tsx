'use client';

import { CheckCircle2, Star } from 'lucide-react';
import { useState } from 'react';

import { useSelectGenerationImageMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import { Alert, Button } from '@/shared/ui';

/**
 * Yakuniy variantni belgilash.
 *
 * Bu **chop etish emas** — Uzum'ga yuborish alohida, ikki bosqichli tasdiq
 * talab qiladigan qadam. Shuning uchun bu yerda qo'shimcha tasdiq yo'q:
 * tanlovni istalgan vaqtda boshqa variantga o'tkazish mumkin.
 */
export function SelectImageButton({
  requestId,
  imageId,
  isSelected,
  disabled = false,
}: {
  requestId: string;
  imageId: string;
  isSelected: boolean;
  disabled?: boolean;
}) {
  const [error, setError] = useState<string | null>(null);
  const [selectImage, { isLoading }] = useSelectGenerationImageMutation();

  async function run() {
    setError(null);

    try {
      await selectImage({ requestId, imageId }).unwrap();
    } catch (caught) {
      setError(getApiErrorMessage(caught as never));
    }
  }

  if (isSelected) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[13px] font-medium text-emerald-700 ring-1 ring-emerald-200 ring-inset">
        <CheckCircle2 className="size-3.5" />
        Tanlangan
      </span>
    );
  }

  return (
    <div className="space-y-2">
      <Button
        size="sm"
        disabled={disabled}
        loading={isLoading}
        icon={<Star className="size-3.5" />}
        onClick={() => void run()}
      >
        Asosiy qilib tanlash
      </Button>

      {error ? <Alert tone="error">{error}</Alert> : null}
    </div>
  );
}
