import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

const BASE =
  'w-full rounded-xl bg-white px-3.5 text-sm text-slate-900 ring-1 ring-slate-200 outline-none transition ' +
  'placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 ' +
  'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400';

const INVALID = 'ring-rose-300 focus:ring-rose-500';

export function Input({
  invalid = false,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(BASE, 'h-11', invalid && INVALID, className)}
    />
  );
}

export function Textarea({
  invalid = false,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      {...props}
      aria-invalid={invalid || undefined}
      className={cn(BASE, 'py-2.5 leading-relaxed', invalid && INVALID, className)}
    />
  );
}
