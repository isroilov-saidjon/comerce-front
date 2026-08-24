import type { Metadata } from 'next';

import { PERMISSIONS } from '@/entities/user';
import { PermissionGuard } from '@/features/auth-guard';
import { UzumExportDetailPage } from '@/views/uzum-export-detail';

export const metadata: Metadata = {
  title: 'Eksport — Comerce',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <PermissionGuard permission={PERMISSIONS.UZUM_PUBLISH}>
      <UzumExportDetailPage exportId={id} />
    </PermissionGuard>
  );
}
