import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  counter,
  children,
  className,
}: {
  label?: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: string | null;
  required?: boolean;
  /** Masalan "12/60" — matn uzunligi chegarasi uchun. */
  counter?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label ? (
        <div className="flex items-baseline justify-between gap-3">
          <label
            htmlFor={htmlFor}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
            {required ? <span className="ml-0.5 text-rose-500">*</span> : null}
          </label>
          {counter ? (
            <span className="text-[12px] text-slate-400 tabular-nums">
              {counter}
            </span>
          ) : null}
        </div>
      ) : null}

      {children}

      {error ? (
        <p className="text-[13px] text-rose-600">{error}</p>
      ) : hint ? (
        <p className="text-[13px] text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}
