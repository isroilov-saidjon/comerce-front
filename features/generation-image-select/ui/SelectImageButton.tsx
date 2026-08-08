'use client';

import { CheckCircle2, OctagonX, Star } from 'lucide-react';
import { useState } from 'react';

import { useSelectGenerationImageMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import { Alert, AlertDescription, Badge, Button } from '@/shared/ui';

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
      <Badge variant="success" className="h-8 gap-1.5 rounded-md px-2.5 text-sm">
        <CheckCircle2 />
        Tanlangan
      </Badge>
    );
  }

  return (
    <div className="space-y-2">
      <Button
        size="sm"
        disabled={disabled}
        loading={isLoading}
        onClick={() => void run()}
      >
        {isLoading ? null : <Star />}
        Asosiy qilib tanlash
      </Button>

      {error ? (
        <Alert variant="destructive">
          <OctagonX />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
    </div>
  );
}
