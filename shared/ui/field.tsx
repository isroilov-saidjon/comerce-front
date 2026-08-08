import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import { Label } from './label';

/**
 * Forma maydoni uchun o'ram: yorliq, ixtiyoriy hisoblagich, izoh yoki xato.
 *
 * Xato bo'lganda izoh o'rniga xato ko'rsatiladi — ikkalasi bir vaqtda emas.
 */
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
          <Label htmlFor={htmlFor}>
            {label}
            {required ? (
              <span aria-hidden className="text-destructive">
                *
              </span>
            ) : null}
          </Label>
          {counter ? (
            <span className="text-xs tabular-nums text-muted-foreground">
              {counter}
            </span>
          ) : null}
        </div>
      ) : null}

      {children}

      {error ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : hint ? (
        <p className="text-sm text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
