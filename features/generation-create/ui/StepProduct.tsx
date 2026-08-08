'use client';

import { DESCRIPTION_MAX } from '@/entities/generation';
import { Field, Textarea } from '@/shared/ui';
import type { WizardState } from '../model/use-generation-wizard';
import { ImageDropzone } from './ImageDropzone';

export function StepProduct({
  state,
  errors,
  onFileSelect,
  onChange,
}: {
  state: WizardState;
  errors: Record<string, string>;
  onFileSelect: (file: File | null) => void;
  onChange: (changes: Partial<WizardState>) => void;
}) {
  return (
    <div className="space-y-5">
      <Field
        label="Mahsulot rasmi"
        required
        error={errors.image || null}
        hint="Kartochka shu rasm asosida yasaladi — mahsulot aniq ko‘rinsin."
      >
        <ImageDropzone
          file={state.file}
          previewUrl={state.previewUrl}
          onSelect={onFileSelect}
          invalid={Boolean(errors.image)}
        />
      </Field>

      <Field
        label="Mahsulot tavsifi"
        htmlFor="description"
        hint="Material, rang, o‘lcham kabi tafsilotlar natijani aniqroq qiladi."
        error={errors.description || null}
        counter={`${state.description.length}/${DESCRIPTION_MAX}`}
      >
        <Textarea
          id="description"
          rows={4}
          maxLength={DESCRIPTION_MAX}
          value={state.description}
          aria-invalid={Boolean(errors.description)}
          placeholder="100% paxta, yozgi engil ko‘ylak, oq rang"
          onChange={(event) => {
            onChange({ description: event.target.value });
          }}
        />
      </Field>
    </div>
  );
}
