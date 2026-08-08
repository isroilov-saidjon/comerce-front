'use client';

import {
  CheckCircle2,
  Layers,
  Loader2,
  Lock,
  TriangleAlert,
  XCircle,
} from 'lucide-react';

import { useSession } from '@/entities/session';
import { USER_STATUS, displayName } from '@/entities/user';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Card,
  EmptyState,
} from '@/shared/ui';
import { useDashboardData } from '../model/use-dashboard-data';
import { AccessSummary } from './AccessSummary';
import { RecentGenerations } from './RecentGenerations';
import { StatCard } from './StatCard';

export function DashboardPage() {
  const { user } = useSession();
  const { canViewGenerations, recent, stats, isLive } = useDashboardData();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">
          Salom{user ? `, ${displayName(user)}` : ''} 👋
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Mahsulot kartochkalari va generatsiya holati shu yerda.
        </p>
      </div>

      {user?.status === USER_STATUS.PENDING ? (
        <Alert variant="warning">
          <TriangleAlert />
          <AlertTitle>Hisobingiz hali tasdiqlanmagan</AlertTitle>
          <AlertDescription>
            Administrator hisobingizni tasdiqlagach, barcha bo‘limlar ochiladi.
          </AlertDescription>
        </Alert>
      ) : null}

      {canViewGenerations ? (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label="Jami so‘rovlar"
              value={stats.total}
              icon={Layers}
              loading={stats.isLoading}
            />
            <StatCard
              label="Ishlanmoqda"
              value={stats.processing}
              icon={Loader2}
              tone="accent"
              loading={stats.isLoading}
              hint={isLive ? 'jonli' : undefined}
            />
            <StatCard
              label="Tayyor"
              value={stats.completed}
              icon={CheckCircle2}
              tone="success"
              loading={stats.isLoading}
            />
            <StatCard
              label="Xato"
              value={stats.failed}
              icon={XCircle}
              tone="danger"
              loading={stats.isLoading}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RecentGenerations
                items={recent.data?.items ?? []}
                isLoading={recent.isLoading}
                isFetching={recent.isFetching}
                error={recent.error}
                isLive={isLive}
                onRetry={() => void recent.refetch()}
              />
            </div>
            <AccessSummary />
          </div>
        </>
      ) : (
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <EmptyState
              icon={<Lock />}
              title="Generatsiya bo‘limi yopiq"
              description="Bu ma’lumotlarni ko‘rish uchun “Generatsiya qilish” ruxsati kerak. Administratorga murojaat qiling."
            />
          </Card>
          <AccessSummary />
        </div>
      )}
    </div>
  );
}
