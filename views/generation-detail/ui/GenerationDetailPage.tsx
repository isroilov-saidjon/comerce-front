'use client';

import { ArrowLeft, Loader2, OctagonX, TriangleAlert } from 'lucide-react';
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
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardHeader,
  CardTitle,
  EmptyState,
  ExpandableAlert,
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
              <Button asChild variant="outline">
                <Link href={ROUTES.generations}>Ro‘yxatga qaytish</Link>
              </Button>
            ) : (
              <Button variant="outline" onClick={() => void query.refetch()}>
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
  const progressPercent =
    progress.total > 0
      ? Math.min(100, Math.round((progress.settled / progress.total) * 100))
      : 0;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href={ROUTES.generations}>
            <ArrowLeft className="size-4" />
            Generatsiyalar
          </Link>
        </Button>

        <GenerationStatusBadge status={detail.status} />

        {detail.completedAt ? (
          <span className="text-xs text-muted-foreground">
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
        <Card className="gap-0 p-5">
          <div className="mb-3 flex items-center gap-2">
            <Loader2 className="size-4 animate-spin text-primary" />
            <p className="text-sm font-medium">Generatsiya davom etmoqda</p>
            <span className="ml-auto text-sm text-muted-foreground tabular-nums">
              {progress.settled} / {progress.total}
            </span>
          </div>
          <Progress
            value={progressPercent}
            aria-label="Generatsiya jarayoni"
            className="h-2"
          />
          <p className="mt-3 text-xs text-muted-foreground">
            Bu bir necha daqiqa olishi mumkin — sahifani yopsangiz ham jarayon
            davom etadi.
          </p>
        </Card>
      ) : null}

      {detail.status === GENERATION_STATUS.FAILED && detail.errorMessage ? (
        <ExpandableAlert
          variant="destructive"
          title="Generatsiya bajarilmadi"
          conciseMessage="Generatsiya jarayonida xatolik yuz berdi."
          fullMessage={detail.errorMessage}
        />
      ) : null}

      {detail.status === GENERATION_STATUS.PARTIAL ? (
        <ExpandableAlert
          variant="warning"
          title="Bir qism variantlar tayyor bo'lmadi"
          conciseMessage={`${progress.failed} ta variantda xatolik yuz berdi. Qolganlari ishlatishga tayyor.`}
          fullMessage={detail.images
            .filter((img) => img.errorMessage)
            .map((img, i) => `Variant ${i + 1}: ${img.errorMessage}`)
            .join('\n')}
        />
      ) : null}

      {budgetLeft <= 2 && budgetLeft > 0 ? (
        <Alert variant="warning">
          <TriangleAlert className="size-4" />
          <AlertDescription>
            Bu so'rov uchun {budgetLeft} ta generatsiya urinishi qoldi.
          </AlertDescription>
        </Alert>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <Card className="gap-0 p-5">
          <div className="mb-5 flex items-baseline justify-between gap-3">
            <h2 className="text-base font-semibold">Variantlar</h2>
            <span className="text-xs text-muted-foreground tabular-nums">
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
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <Skeleton className="h-6 w-64" />
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <Card className="p-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="aspect-square rounded-xl" />
            ))}
          </div>
        </Card>
        <Card className="h-fit gap-0 py-0">
          <CardHeader className="border-b px-5 py-4">
            <CardTitle className="text-base">So'rov tafsilotlari</CardTitle>
          </CardHeader>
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
