import { Badge, type BadgeTone } from '@/shared/ui';
import { USER_STATUS, type UserStatus } from '../model/types';

const STATUS_VIEW: Record<UserStatus, { label: string; tone: BadgeTone }> = {
  [USER_STATUS.PENDING]: { label: 'Tasdiq kutilmoqda', tone: 'warning' },
  [USER_STATUS.ACTIVE]: { label: 'Faol', tone: 'success' },
  [USER_STATUS.BLOCKED]: { label: 'Bloklangan', tone: 'danger' },
};

export function UserStatusBadge({ status }: { status: UserStatus }) {
  const view = STATUS_VIEW[status];

  return <Badge tone={view.tone}>{view.label}</Badge>;
}
