import type { Metadata } from 'next';

import { PermissionGuard } from '@/features/auth-guard';
import { PERMISSIONS } from '@/entities/user';
import { GenerationDetailPage } from '@/views/generation-detail';

export const metadata: Metadata = {
  title: 'Generatsiya — CoMerce',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <PermissionGuard permission={PERMISSIONS.GENERATION_RUN}>
      <GenerationDetailPage requestId={id} />
    </PermissionGuard>
  );
}
