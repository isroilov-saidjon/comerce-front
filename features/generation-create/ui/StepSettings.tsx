'use client';

import {
  ASPECT_RATIO_OPTIONS,
  CTA_TEXT_MAX,
  FIDELITY_OPTIONS,
  FORMAT_OPTIONS,
  IMAGE_COUNT_MAX,
  IMAGE_COUNT_MIN,
  LANGUAGE_OPTIONS,
  findNumericClaim,
} from '@/entities/generation';
import { cn } from '@/shared/lib/cn';
import {
  Field,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  ToggleGroup,
  ToggleGroupItem,
} from '@/shared/ui';
import type { WizardState } from '../model/use-generation-wizard';

const COUNTS = Array.from(
  { length: IMAGE_COUNT_MAX - IMAGE_COUNT_MIN + 1 },
  (_, index) => IMAGE_COUNT_MIN + index,
);

export function StepSettings({
  state,
  errors,
  onChange,
}: {
  state: WizardState;
  errors: Record<string, string>;
  onChange: (changes: Partial<WizardState>) => void;
}) {
  // Yozayotgan paytda darhol ogohlantiramiz — yuborishni kutmasdan.
  const ctaClaim = state.ctaText.trim()
    ? findNumericClaim(state.ctaText)
    : null;

  return (
    <div className="space-y-6">
      <Field
        label="Nechta variant"
        hint="Har bir variant alohida model chaqiruvi — ko‘proq variant ko‘proq vaqt oladi."
      >
        <ToggleGroup
          type="single"
          variant="outline"
          value={String(state.imageCount)}
          // Bo'sh qiymat — tanlovni olib tashlash urinishi; joriy holat qoladi.
          onValueChange={(value) => {
            if (value) onChange({ imageCount: Number(value) });
          }}
          className="flex-wrap justify-start"
        >
          {COUNTS.map((count) => (
            <ToggleGroupItem
              key={count}
              value={String(count)}
              aria-label={`${count} ta variant`}
              className="size-10 tabular-nums"
            >
              {count}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Field>

      <Field label="Nisbat">
        <ToggleGroup
          type="single"
          variant="outline"
          value={state.aspectRatio}
          onValueChange={(value) => {
            if (value) {
              onChange({
                aspectRatio: value as WizardState['aspectRatio'],
              });
            }
          }}
          className="flex-wrap justify-start"
        >
          {ASPECT_RATIO_OPTIONS.map((option) => (
            <ToggleGroupItem
              key={option.value}
              value={option.value}
              className="h-10 gap-2.5 px-3"
            >
              <span
                style={{ aspectRatio: option.ratio }}
                className="h-5 rounded-[3px] border-2 border-current opacity-60"
              />
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Field>

      <Field
        label="Mahsulotga sodiqlik"
        hint="Model mahsulotni qanchalik erkin qayta talqin qilishi mumkin."
      >
        <RadioGroup
          value={state.fidelity}
          onValueChange={(value) => {
            onChange({ fidelity: value as WizardState['fidelity'] });
          }}
          className="grid gap-2 sm:grid-cols-2"
        >
          {FIDELITY_OPTIONS.map((option) => {
            const selected = state.fidelity === option.value;

            return (
              <Label
                key={option.value}
                htmlFor={`fidelity-${option.value}`}
                className={cn(
                  'items-start gap-3 rounded-lg border px-3.5 py-3 transition-colors',
                  selected
                    ? 'border-primary bg-primary/8'
                    : 'hover:bg-muted/60',
                )}
              >
                <RadioGroupItem
                  id={`fidelity-${option.value}`}
                  value={option.value}
                  className="mt-0.5"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                    {option.description}
                  </span>
                </span>
              </Label>
            );
          })}
        </RadioGroup>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Format" htmlFor="format">
          <SelectBox
            id="format"
            label="Format"
            value={state.format}
            options={FORMAT_OPTIONS}
            onChange={(value) => {
              onChange({ format: value });
            }}
          />
        </Field>

        <Field label="Matn tili" htmlFor="language">
          <SelectBox
            id="language"
            label="Matn tili"
            value={state.language}
            options={LANGUAGE_OPTIONS}
            onChange={(value) => {
              onChange({ language: value });
            }}
          />
        </Field>
      </div>

      <Field
        label="Chaqiruv matni (CTA)"
        htmlFor="cta"
        counter={`${state.ctaText.length}/${CTA_TEXT_MAX}`}
        error={
          errors.ctaText ||
          (ctaClaim
            ? `Raqamli ma’lumot ishlatib bo‘lmaydi (topildi: "${ctaClaim}")`
            : null)
        }
        hint="Ixtiyoriy. Narx, foiz va muddat rasmga chizilmaydi — umumiy chaqiruv yozing."
      >
        <Input
          id="cta"
          maxLength={CTA_TEXT_MAX}
          value={state.ctaText}
          aria-invalid={Boolean(errors.ctaText || ctaClaim)}
          placeholder="Bugun buyurtma bering"
          onChange={(event) => {
            onChange({ ctaText: event.target.value });
          }}
        />
      </Field>
    </div>
  );
}

function SelectBox<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        onChange(next as T);
      }}
    >
      <SelectTrigger id={id} aria-label={label} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
