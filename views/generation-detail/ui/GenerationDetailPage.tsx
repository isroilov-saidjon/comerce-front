'use client';

import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

import {
  ACTIVE_GENERATION_STATUSES,
  GENERATION_STATUS,
  GenerationStatusBadge,
} from '@/entities/generation';
import { CancelGenerationButton } from '@/features/generation-cancel';
import { RetryGenerationButton } from '@/features/generation-retry';
import { getApiErrorMessage, getApiErrorStatus } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { formatDateTime } from '@/shared/lib/format';
import {
  Alert,
  Button,
  Card,
  CardHeader,
  EmptyState,
  Progress,
  Skeleton,
} from '@/shared/ui';
import { GenerationGallery } from '@/widgets/generation-gallery';
import { useGenerationDetail } from '../model/use-generation-detail';
import { GenerationSummary } from './GenerationSummary';

export function GenerationDetailPage({ requestId }: { requestId: string }) {
  const { query, detail, isActive, progress } = useGenerationDetail(requestId);

  if (query.isLoading) {
    return <DetailSkeleton />;
  }

  if (query.error || !detail) {
    const notFound = getApiErrorStatus(query.error) === 404;

    return (
      <Card className="mx-auto max-w-2xl">
        <EmptyState
          title={notFound ? 'So‘rov topilmadi' : 'Ma’lumotni olib bo‘lmadi'}
          description={
            notFound
              ? 'Bu generatsiya so‘rovi o‘chirilgan yoki sizga tegishli emas.'
              : getApiErrorMessage(query.error)
          }
          action={
            notFound ? (
              <Link
                href={ROUTES.generations}
                className="inline-flex h-10 items-center rounded-xl bg-white px-4 text-sm font-medium text-slate-800 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
              >
                Ro‘yxatga qaytish
              </Link>
            ) : (
              <Button
                variant="secondary"
                onClick={() => void query.refetch()}
              >
                Qayta urinish
              </Button>
            )
          }
        />
      </Card>
    );
  }

  const canCancel = ACTIVE_GENERATION_STATUSES.includes(detail.status);
  const budgetLeft = detail.attemptsLimit - detail.attemptsUsed;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={ROUTES.generations}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="size-4" />
          Generatsiyalar
        </Link>

        <GenerationStatusBadge status={detail.status} />

        {detail.completedAt ? (
          <span className="text-[12.5px] text-slate-400">
            Yakunlandi: {formatDateTime(detail.completedAt)}
          </span>
        ) : null}

        <div className="ml-auto flex items-center gap-2">
          {progress.failed > 0 && !isActive ? (
            <RetryGenerationButton
              requestId={detail.id}
              failedCount={progress.failed}
            />
          ) : null}
          {canCancel ? <CancelGenerationButton requestId={detail.id} /> : null}
        </div>
      </div>

      {isActive ? (
        <Card className="p-4">
          <div className="mb-2.5 flex items-center gap-2">
            <Loader2 className="size-4 animate-spin text-blue-600" />
            <p className="text-[13px] font-medium text-slate-900">
              Generatsiya davom etmoqda
            </p>
            <span className="ml-auto text-[13px] text-slate-500 tabular-nums">
              {progress.settled} / {progress.total}
            </span>
          </div>
          <Progress value={progress.settled} max={progress.total} />
          <p className="mt-2 text-[12.5px] text-slate-500">
            Bu bir necha daqiqa olishi mumkin — sahifani yopsangiz ham jarayon
            davom etadi.
          </p>
        </Card>
      ) : null}

      {detail.status === GENERATION_STATUS.FAILED && detail.errorMessage ? (
        <Alert tone="error" title="Generatsiya bajarilmadi">
          {detail.errorMessage}
        </Alert>
      ) : null}

      {detail.status === GENERATION_STATUS.PARTIAL ? (
        <Alert tone="warning" title="Bir qism variantlar tayyor bo‘lmadi">
          {progress.failed} ta variantda xatolik yuz berdi. Qolganlari
          ishlatishga tayyor.
        </Alert>
      ) : null}

      {budgetLeft <= 2 && budgetLeft > 0 ? (
        <Alert tone="warning">
          Bu so‘rov uchun {budgetLeft} ta generatsiya urinishi qoldi.
        </Alert>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
        <Card className="p-4 sm:p-5">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-slate-900">
              Variantlar
            </h2>
            <span className="text-[12.5px] text-slate-500 tabular-nums">
              {progress.completed} ta tayyor
            </span>
          </div>

          <GenerationGallery
            requestId={detail.id}
            images={detail.images}
            aspectRatio={detail.settings.aspectRatio}
          />
        </Card>

        <GenerationSummary detail={detail} />
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-5">
      <Skeleton className="h-6 w-64" />
      <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
        <Card className="p-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="aspect-square rounded-2xl" />
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="So‘rov tafsilotlari" />
          <div className="space-y-3 p-5">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-4 w-full" />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
