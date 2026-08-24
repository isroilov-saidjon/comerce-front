import type { Metadata } from 'next';

import { PERMISSIONS } from '@/entities/user';
import { PermissionGuard } from '@/features/auth-guard';
import { UzumPublishPage } from '@/views/uzum-publish';

export const metadata: Metadata = {
  title: 'Uzum’ga chiqarish — Comerce',
};

export default function Page() {
  return (
    <PermissionGuard permission={PERMISSIONS.UZUM_PUBLISH}>
      <UzumPublishPage />
    </PermissionGuard>
  );
}
