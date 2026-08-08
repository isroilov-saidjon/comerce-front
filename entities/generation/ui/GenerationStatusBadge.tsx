import {
  CheckCircle2,
  CircleSlash,
  Clock,
  Loader2,
  TriangleAlert,
  XCircle,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Badge, type BadgeVariant } from '@/shared/ui';
import { GENERATION_STATUS, type GenerationStatus } from '../model/types';

const STATUS_VIEW: Record<
  GenerationStatus,
  { label: string; variant: BadgeVariant; icon: ReactNode }
> = {
  [GENERATION_STATUS.PENDING]: {
    label: 'Navbatda',
    variant: 'muted',
    icon: <Clock />,
  },
  [GENERATION_STATUS.PROCESSING]: {
    label: 'Ishlanmoqda',
    variant: 'accent',
    icon: <Loader2 className="animate-spin" />,
  },
  [GENERATION_STATUS.COMPLETED]: {
    label: 'Tayyor',
    variant: 'success',
    icon: <CheckCircle2 />,
  },
  [GENERATION_STATUS.PARTIAL]: {
    label: 'Qisman',
    variant: 'warning',
    icon: <TriangleAlert />,
  },
  [GENERATION_STATUS.FAILED]: {
    label: 'Xato',
    variant: 'destructive',
    icon: <XCircle />,
  },
  [GENERATION_STATUS.CANCELLED]: {
    label: 'Bekor qilingan',
    variant: 'muted',
    icon: <CircleSlash />,
  },
};

export function GenerationStatusBadge({ status }: { status: GenerationStatus }) {
  const view = STATUS_VIEW[status];

  return (
    <Badge variant={view.variant}>
      {view.icon}
      {view.label}
    </Badge>
  );
}
