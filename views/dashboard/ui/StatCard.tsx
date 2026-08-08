import type { LucideIcon } from 'lucide-react';

import { cn } from '@/shared/lib/cn';
import { Card, Skeleton } from '@/shared/ui';

type Tone = 'neutral' | 'accent' | 'success' | 'danger';

const ICON_TONES: Record<Tone, string> = {
  neutral: 'bg-chip text-muted-foreground',
  accent: 'bg-primary/12 text-icon-accent',
  success: 'bg-success/12 text-success',
  danger: 'bg-destructive/12 text-destructive',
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
    <Card className="gap-0 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-muted-foreground">
            {label}
          </p>
          {loading ? (
            <Skeleton className="mt-2 h-8 w-12" />
          ) : (
            <p className="mt-1.5 font-display text-[28px] leading-none font-bold tabular-nums">
              {value}
            </p>
          )}
          {hint ? (
            <p className="mt-1.5 truncate text-xs text-muted-foreground/70">
              {hint}
            </p>
          ) : null}
        </div>
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-lg',
            ICON_TONES[tone],
          )}
        >
          <Icon className="size-[18px]" strokeWidth={1.7} />
        </span>
      </div>
    </Card>
  );
}
