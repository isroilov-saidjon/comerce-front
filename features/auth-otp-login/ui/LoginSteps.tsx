'use client';

import { Check } from 'lucide-react';

import { LOGIN_SESSION_STATUS, type LoginSessionStatus } from '@/entities/session';
import { cn } from '@/shared/lib/cn';

const STEPS = [
  'Botga o‘ting va /start bosing',
  'Telefon raqamingizni ulashing',
  'Bot bergan kodni kiriting',
] as const;

/** Sessiya holati → nechanchi qadam faol (0 dan boshlab). */
const STEP_INDEX: Record<LoginSessionStatus, number> = {
  [LOGIN_SESSION_STATUS.WAITING_BOT]: 0,
  [LOGIN_SESSION_STATUS.WAITING_PHONE]: 1,
  [LOGIN_SESSION_STATUS.WAITING_APPROVAL]: 1,
  [LOGIN_SESSION_STATUS.OTP_SENT]: 2,
  [LOGIN_SESSION_STATUS.CONSUMED]: 3,
};

export function LoginSteps({ status }: { status: LoginSessionStatus }) {
  const current = STEP_INDEX[status];

  return (
    <ol className="space-y-2.5">
      {STEPS.map((step, index) => {
        const done = index < current;
        const active = index === current;

        return (
          <li key={step} className="flex items-center gap-2.5">
            <span
              className={cn(
                'flex size-5.5 shrink-0 items-center justify-center rounded-full border text-2xs font-bold transition-colors',
                done && 'border-transparent bg-success/15 text-success',
                active && 'bg-brand border-transparent text-white',
                !done &&
                  !active &&
                  'border-border-strong bg-elevated text-muted-foreground',
              )}
            >
              {done ? <Check className="size-3" strokeWidth={3} /> : index + 1}
            </span>
            <span
              className={cn(
                'text-sm transition-colors',
                active ? 'font-semibold text-foreground' : 'text-muted-foreground',
                done && 'text-muted-foreground/70 line-through',
              )}
            >
              {step}
            </span>
            {active ? (
              <span className="ml-auto flex size-1.5 shrink-0 animate-pulse rounded-full bg-primary" />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
