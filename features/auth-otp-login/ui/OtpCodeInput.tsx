'use client';

import { useId, type ClipboardEvent, type KeyboardEvent } from 'react';

import { cn } from '@/shared/lib/cn';
import { OTP_CODE_LENGTH as LENGTH } from '../model/schema';

/**
 * 6 xonali kod uchun kataklar.
 *
 * Ostida bitta boshqariladigan qiymat turadi — kataklar shunchaki ko'rinish,
 * shuning uchun qo'yib-nusxalash (paste) va o'chirish tabiiy ishlaydi.
 */
export function OtpCodeInput({
  id,
  value,
  onChange,
  invalid = false,
  disabled = false,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  disabled?: boolean;
}) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const digits = value.padEnd(LENGTH, ' ').slice(0, LENGTH).split('');

  function focusInput() {
    document.getElementById(inputId)?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Faqat raqam, boshqaruv tugmalari va nusxalash kombinatsiyalari.
    if (
      event.key.length === 1 &&
      !/\d/.test(event.key) &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      event.preventDefault();
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, LENGTH);

    onChange(pasted);
  }

  return (
    <div className="relative">
      <input
        id={inputId}
        value={value}
        disabled={disabled}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={LENGTH}
        aria-invalid={invalid}
        aria-label="Bir martalik kod"
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        onChange={(event) => {
          onChange(event.target.value.replace(/\D/g, '').slice(0, LENGTH));
        }}
        className="absolute inset-0 z-10 h-full w-full cursor-default opacity-0"
      />
      <div
        className={cn(
          'grid grid-cols-6 gap-2',
          disabled && 'opacity-60',
        )}
        onClick={focusInput}
      >
        {digits.map((digit, index) => {
          const filled = digit.trim() !== '';
          const isNext = index === value.length && !disabled;

          return (
            <div
              key={index}
              className={cn(
                'flex h-14 items-center justify-center rounded-xl bg-white text-xl font-semibold tabular-nums transition',
                'ring-1 ring-slate-200',
                filled && 'text-slate-900',
                isNext && 'ring-2 ring-blue-500',
                invalid && 'ring-rose-300',
              )}
            >
              {filled ? digit : <span className="text-slate-300">•</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
