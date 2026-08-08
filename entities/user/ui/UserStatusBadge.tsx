import { Badge, type BadgeVariant } from '@/shared/ui';
import { USER_STATUS, type UserStatus } from '../model/types';

const STATUS_VIEW: Record<UserStatus, { label: string; variant: BadgeVariant }> =
  {
    [USER_STATUS.PENDING]: { label: 'Tasdiq kutilmoqda', variant: 'warning' },
    [USER_STATUS.ACTIVE]: { label: 'Faol', variant: 'success' },
    [USER_STATUS.BLOCKED]: { label: 'Bloklangan', variant: 'destructive' },
  };

export function UserStatusBadge({ status }: { status: UserStatus }) {
  const view = STATUS_VIEW[status];

  return <Badge variant={view.variant}>{view.label}</Badge>;
}
