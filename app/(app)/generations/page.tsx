import type { Metadata } from 'next';

import { PermissionGuard } from '@/features/auth-guard';
import { PERMISSIONS } from '@/entities/user';
import { GenerationsPage } from '@/views/generations';

export const metadata: Metadata = {
  title: 'Generatsiyalar — CoMerce',
};

export default function Page() {
  return (
    <PermissionGuard permission={PERMISSIONS.GENERATION_RUN}>
      <GenerationsPage />
    </PermissionGuard>
  );
}
