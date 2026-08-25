'use client';

import { OctagonX, Wand2 } from 'lucide-react';
import { useState } from 'react';

import { useEditGenerationImageMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import {
  Alert,
  AlertDescription,
  Button,
  Field,
  Modal,
  Textarea,
} from '@/shared/ui';
import { EDIT_PROMPT_MAX, editPromptSchema } from '../model/schema';

/**
 * Rasmni erkin matnli ko'rsatma bilan tahrirlash.
 *
 * Natija asl rasm ustiga yozilmaydi — yangi versiya sifatida qo'shiladi
 * (`parentImageId`, `version`), shuning uchun eski variant yo'qolmaydi.
 */
export function EditImageDialog({
  requestId,
  imageId,
  disabled = false,
}: {
  requestId: string;
  imageId: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [editImage, { isLoading }] = useEditGenerationImageMutation();

  function close() {
    setOpen(false);
    setError(null);
  }

  async function submit() {
    const parsed = editPromptSchema.safeParse(prompt);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? null);
      return;
    }

    setError(null);

    try {
      await editImage({ requestId, imageId, prompt: parsed.data }).unwrap();
      setPrompt('');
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
        className="bg-background/90 backdrop-blur-sm"
        disabled={disabled}
        onClick={() => {
          setOpen(true);
        }}
      >
        <Wand2 className="size-4" />
        Tahrirlash
      </Button>

      <Modal
        open={open}
        onClose={close}
        title="Rasmni tahrirlash"
        description="Ko‘rsatma bo‘yicha yangi versiya yaratiladi — joriy variant saqlanib qoladi."
        footer={
          <>
            <Button
              variant="ghost"
              size="sm"
              disabled={isLoading}
              onClick={close}
            >
              Bekor qilish
            </Button>
            <Button
              size="sm"
              loading={isLoading}
              onClick={() => void submit()}
            >
              Yangi versiya yaratish
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Field
            label="Nima o‘zgartirilsin?"
            htmlFor="edit-prompt"
            counter={`${prompt.length}/${EDIT_PROMPT_MAX}`}
            hint="Narx, foiz va muddat kabi raqamli ma’lumot yozib bo‘lmaydi."
          >
            <Textarea
              id="edit-prompt"
              rows={4}
              maxLength={EDIT_PROMPT_MAX}
              value={prompt}
              aria-invalid={Boolean(error)}
              placeholder="Fonni iliqroq bej rangga o‘zgartir va soyani yumshoqroq qil"
              onChange={(event) => {
                setPrompt(event.target.value);
                setError(null);
              }}
            />
          </Field>

          {error ? (
            <Alert variant="destructive">
              <OctagonX />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
        </div>
      </Modal>
    </>
  );
}
