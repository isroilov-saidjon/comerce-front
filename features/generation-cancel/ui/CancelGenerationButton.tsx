'use client';

import { CircleSlash, OctagonX } from 'lucide-react';
import { useState } from 'react';

import { useCancelGenerationRequestMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import { Alert, AlertDescription, Button, Modal } from '@/shared/ui';

/**
 * So'rovni bekor qilish.
 *
 * Tasdiq so'raladi: navbatdagi job'lar o'chadi va sarflangan urinishlar
 * qaytarilmaydi.
 */
export function CancelGenerationButton({ requestId }: { requestId: string }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cancelRequest, { isLoading }] = useCancelGenerationRequestMutation();

  async function confirm() {
    setError(null);

    try {
      await cancelRequest(requestId).unwrap();
      setOpen(false);
    } catch (caught) {
      setError(getApiErrorMessage(caught as never));
    }
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          setOpen(true);
        }}
      >
        <CircleSlash />
        Bekor qilish
      </Button>

      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        title="Generatsiyani bekor qilasizmi?"
        description="Navbatdagi variantlar o‘chiriladi. Ishlab turgan variant tugaydi, lekin natijasi saqlanmaydi."
        footer={
          <>
            <Button
              variant="ghost"
              size="sm"
              disabled={isLoading}
              onClick={() => {
                setOpen(false);
              }}
            >
              Yo‘q
            </Button>
            <Button
              variant="destructive"
              size="sm"
              loading={isLoading}
              onClick={() => void confirm()}
            >
              Ha, bekor qilinsin
            </Button>
          </>
        }
      >
        {error ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : (
          <p className="text-sm text-muted-foreground">
            Bu amalni orqaga qaytarib bo‘lmaydi.
          </p>
        )}
      </Modal>
    </>
  );
}
