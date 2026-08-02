import type { LucideIcon } from 'lucide-react';

import { cn } from '@/shared/lib/cn';
import { Card, Skeleton } from '@/shared/ui';

type Tone = 'neutral' | 'accent' | 'success' | 'danger';

const ICON_TONES: Record<Tone, string> = {
  neutral: 'bg-slate-100 text-slate-500',
  accent: 'bg-blue-50 text-blue-600',
  success: 'bg-emerald-50 text-emerald-600',
  danger: 'bg-rose-50 text-rose-600',
};

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = 'neutral',
  loading = false,
  hint,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  tone?: Tone;
  loading?: boolean;
  hint?: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-slate-500">
            {label}
          </p>
          {loading ? (
            <Skeleton className="mt-2 h-7 w-12" />
          ) : (
            <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
              {value}
            </p>
          )}
          {hint ? (
            <p className="mt-1 truncate text-[12px] text-slate-400">{hint}</p>
          ) : null}
        </div>
        <span
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-xl',
            ICON_TONES[tone],
          )}
        >
          <Icon className="size-[18px]" />
        </span>
      </div>
    </Card>
  );
}
