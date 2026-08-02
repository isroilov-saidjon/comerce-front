import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

type Tone = 'info' | 'success' | 'warning' | 'error';

const TONES: Record<Tone, { box: string; icon: ReactNode }> = {
  info: {
    box: 'bg-sky-50 text-sky-900 ring-sky-200',
    icon: <Info className="size-4 shrink-0 text-sky-600" />,
  },
  success: {
    box: 'bg-emerald-50 text-emerald-900 ring-emerald-200',
    icon: <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />,
  },
  warning: {
    box: 'bg-amber-50 text-amber-900 ring-amber-200',
    icon: <AlertTriangle className="size-4 shrink-0 text-amber-600" />,
  },
  error: {
    box: 'bg-rose-50 text-rose-900 ring-rose-200',
    icon: <XCircle className="size-4 shrink-0 text-rose-600" />,
  },
};

export function Alert({
  tone = 'info',
  title,
  children,
  action,
  className,
}: {
  tone?: Tone;
  title?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  const { box, icon } = TONES[tone];

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-3 rounded-xl px-4 py-3 text-[13px] ring-1 ring-inset',
        box,
        className,
      )}
    >
      {icon}
      <div className="min-w-0 flex-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        {children ? <div className={cn(title && 'mt-0.5')}>{children}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
