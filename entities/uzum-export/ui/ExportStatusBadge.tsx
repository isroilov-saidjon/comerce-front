import { CircleCheck, Clock, Loader2, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';

import { Badge, type BadgeVariant } from '@/shared/ui';
import { EXPORT_STATUS, type ExportStatus } from '../model/types';

const STATUS_VIEW: Record<
  ExportStatus,
  { label: string; variant: BadgeVariant; icon: ReactNode }
> = {
  [EXPORT_STATUS.PENDING]: {
    label: 'Navbatda',
    variant: 'muted',
    icon: <Clock />,
  },
  [EXPORT_STATUS.PROCESSING]: {
    label: 'Yaratilmoqda',
    variant: 'accent',
    icon: <Loader2 className="animate-spin" />,
  },
  [EXPORT_STATUS.COMPLETED]: {
    label: 'Tayyor',
    variant: 'success',
    icon: <CircleCheck />,
  },
  [EXPORT_STATUS.FAILED]: {
    label: 'Xato',
    variant: 'destructive',
    icon: <XCircle />,
  },
};

export function ExportStatusBadge({ status }: { status: ExportStatus }) {
  const view = STATUS_VIEW[status];

  return (
    <Badge variant={view.variant}>
      {view.icon}
      {view.label}
    </Badge>
  );
}
