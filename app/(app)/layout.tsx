import type { ReactNode } from 'react';

import { AuthGuard } from '@/features/auth-guard';
import { AppShell } from '@/widgets/app-shell';

/** Login talab qiladigan barcha sahifalar shu karkas ichida. */
export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthGuard>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  );
}
