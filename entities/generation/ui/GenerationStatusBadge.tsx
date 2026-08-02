import {
  CheckCircle2,
  CircleSlash,
  Clock,
  Loader2,
  TriangleAlert,
  XCircle,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Badge, type BadgeTone } from '@/shared/ui';
import { GENERATION_STATUS, type GenerationStatus } from '../model/types';

const STATUS_VIEW: Record<
  GenerationStatus,
  { label: string; tone: BadgeTone; icon: ReactNode }
> = {
  [GENERATION_STATUS.PENDING]: {
    label: 'Navbatda',
    tone: 'neutral',
    icon: <Clock className="size-3.5" />,
  },
  [GENERATION_STATUS.PROCESSING]: {
    label: 'Ishlanmoqda',
    tone: 'accent',
    icon: <Loader2 className="size-3.5 animate-spin" />,
  },
  [GENERATION_STATUS.COMPLETED]: {
    label: 'Tayyor',
    tone: 'success',
    icon: <CheckCircle2 className="size-3.5" />,
  },
  [GENERATION_STATUS.PARTIAL]: {
    label: 'Qisman',
    tone: 'warning',
    icon: <TriangleAlert className="size-3.5" />,
  },
  [GENERATION_STATUS.FAILED]: {
    label: 'Xato',
    tone: 'danger',
    icon: <XCircle className="size-3.5" />,
  },
  [GENERATION_STATUS.CANCELLED]: {
    label: 'Bekor qilingan',
    tone: 'neutral',
    icon: <CircleSlash className="size-3.5" />,
  },
};

export function GenerationStatusBadge({ status }: { status: GenerationStatus }) {
  const view = STATUS_VIEW[status];

  return (
    <Badge tone={view.tone}>
      {view.icon}
      {view.label}
    </Badge>
  );
}
