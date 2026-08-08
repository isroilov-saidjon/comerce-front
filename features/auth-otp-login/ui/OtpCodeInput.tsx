'use client';

import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/shared/ui';
import { OTP_CODE_LENGTH as LENGTH } from '../model/schema';

/**
 * 6 xonali kod uchun kataklar (shadcn `input-otp`).
 *
 * Dizaynda kataklar birlashmagan — har biri alohida chegara va radiusga ega,
 * shuning uchun `InputOTPGroup`ning qo'shilish uslublari bekor qilinadi.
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
  return (
    <InputOTP
      id={id}
      maxLength={LENGTH}
      value={value}
      onChange={onChange}
      disabled={disabled}
      inputMode="numeric"
      autoComplete="one-time-code"
      pattern="^\d*$"
      aria-invalid={invalid}
      aria-label="Bir martalik kod"
      containerClassName="w-full"
    >
      <InputOTPGroup className="grid w-full grid-cols-6 gap-2">
        {Array.from({ length: LENGTH }).map((_, index) => (
          <InputOTPSlot
            key={index}
            index={index}
            aria-invalid={invalid}
            className="h-13 w-full rounded-lg border border-border-strong bg-card text-xl font-bold tabular-nums first:rounded-lg last:rounded-lg data-[active=true]:border-primary"
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
