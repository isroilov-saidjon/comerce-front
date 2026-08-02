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
import { Field, Input } from '@/shared/ui';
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
        <div className="flex flex-wrap gap-1.5">
          {COUNTS.map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => {
                onChange({ imageCount: count });
              }}
              aria-pressed={state.imageCount === count}
              className={cn(
                'size-10 rounded-xl text-sm font-medium tabular-nums transition-colors',
                state.imageCount === count
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50',
              )}
            >
              {count}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Nisbat">
        <div className="flex flex-wrap gap-2">
          {ASPECT_RATIO_OPTIONS.map((option) => {
            const selected = state.aspectRatio === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange({ aspectRatio: option.value });
                }}
                aria-pressed={selected}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors',
                  selected
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50',
                )}
              >
                <span
                  style={{ aspectRatio: option.ratio }}
                  className={cn(
                    'h-5 rounded-[3px] border-2',
                    selected ? 'border-white/70' : 'border-slate-300',
                  )}
                />
                {option.label}
              </button>
            );
          })}
        </div>
      </Field>

      <Field
        label="Mahsulotga sodiqlik"
        hint="Model mahsulotni qanchalik erkin qayta talqin qilishi mumkin."
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {FIDELITY_OPTIONS.map((option) => {
            const selected = state.fidelity === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange({ fidelity: option.value });
                }}
                aria-pressed={selected}
                className={cn(
                  'rounded-xl px-3.5 py-3 text-left transition',
                  selected
                    ? 'bg-blue-50 ring-2 ring-blue-600'
                    : 'bg-white ring-1 ring-slate-200 hover:ring-slate-300',
                )}
              >
                <p
                  className={cn(
                    'text-[13px] font-medium',
                    selected ? 'text-blue-900' : 'text-slate-900',
                  )}
                >
                  {option.label}
                </p>
                <p className="mt-0.5 text-[12px] text-slate-500">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Format" htmlFor="format">
          <SelectBox
            id="format"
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
          invalid={Boolean(errors.ctaText || ctaClaim)}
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
  value,
  options,
  onChange,
}: {
  id: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => {
        onChange(event.target.value as T);
      }}
      className="h-11 w-full rounded-xl bg-white px-3 text-sm text-slate-900 ring-1 ring-slate-200 outline-none transition focus:ring-2 focus:ring-blue-500"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
