import type { Metadata } from 'next';

import { PermissionGuard } from '@/features/auth-guard';
import { PERMISSIONS } from '@/entities/user';
import { GenerationNewPage } from '@/views/generation-new';

export const metadata: Metadata = {
  title: 'Yangi generatsiya — CoMerce',
};

export default function Page() {
  return (
    <PermissionGuard
      permission={[PERMISSIONS.GENERATION_RUN, PERMISSIONS.CATALOG_VIEW]}
    >
      <GenerationNewPage />
    </PermissionGuard>
  );
}
