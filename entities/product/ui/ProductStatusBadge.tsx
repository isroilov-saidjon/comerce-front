import {
  Archive,
  CircleCheck,
  FileText,
  PackageCheck,
  Upload,
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Badge, type BadgeVariant } from '@/shared/ui';
import { PRODUCT_STATUS, type ProductStatus } from '../model/types';

const STATUS_VIEW: Record<
  ProductStatus,
  { label: string; variant: BadgeVariant; icon: ReactNode }
> = {
  [PRODUCT_STATUS.DRAFT]: {
    label: 'Qoralama',
    variant: 'muted',
    icon: <FileText />,
  },
  [PRODUCT_STATUS.READY]: {
    label: 'Tayyor',
    variant: 'success',
    icon: <CircleCheck />,
  },
  [PRODUCT_STATUS.EXPORTED]: {
    label: 'Fayl yaratildi',
    variant: 'accent',
    icon: <Upload />,
  },
  [PRODUCT_STATUS.PUBLISHED]: {
    label: 'Uzum’da',
    variant: 'success',
    icon: <PackageCheck />,
  },
  [PRODUCT_STATUS.ARCHIVED]: {
    label: 'Arxivlangan',
    variant: 'muted',
    icon: <Archive />,
  },
};

export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  const view = STATUS_VIEW[status];

  return (
    <Badge variant={view.variant}>
      {view.icon}
      {view.label}
    </Badge>
  );
}
