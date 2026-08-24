'use client';

import {
  ArrowLeft,
  CircleCheck,
  Loader2,
  OctagonX,
  RotateCw,
  Upload,
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

import {
  EXPORT_STATUS,
  ExportStatusBadge,
  useRetryExportMutation,
} from '@/entities/uzum-export';
import { DownloadExportButton } from '@/features/uzum-export-download';
import { SyncUzumButton } from '@/features/uzum-sync';
import { getApiErrorMessage, getApiErrorStatus } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { formatDateTime } from '@/shared/lib/format';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
} from '@/shared/ui';
import { useExportDetail } from '../model/use-export-detail';

function formatBytes(bytes: number | null): string {
  if (bytes === null) return '—';

  return `${(bytes / 1024).toFixed(0)} KB`;
}

export function UzumExportDetailPage({ exportId }: { exportId: string }) {
  const { query, detail, isActive } = useExportDetail(exportId);
  const [retry, { isLoading: isRetrying }] = useRetryExportMutation();

  async function runRetry() {
    try {
      await retry(exportId).unwrap();
      toast.success('Eksport qayta navbatga qo‘yildi');
    } catch (caught) {
      toast.error(getApiErrorMessage(caught as never));
    }
  }

  if (query.isLoading) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-5">
        <Skeleton className="h-6 w-64" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (query.error || !detail) {
    const notFound = getApiErrorStatus(query.error) === 404;

    return (
      <Card className="mx-auto max-w-2xl">
        <EmptyState
          title={notFound ? 'Eksport topilmadi' : 'Ma’lumotni olib bo‘lmadi'}
          description={
            notFound
              ? 'Bu eksport o‘chirilgan yoki sizga tegishli emas.'
              : getApiErrorMessage(query.error)
          }
          action={
            notFound ? (
              <Button asChild variant="outline">
                <Link href={ROUTES.publishJobs}>Ro‘yxatga qaytish</Link>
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

  const isDone = detail.status === EXPORT_STATUS.COMPLETED;
  const isFailed = detail.status === EXPORT_STATUS.FAILED;

  const facts: { label: string; value: string }[] = [
    { label: 'Kategoriya ID', value: String(detail.categoryId) },
    { label: 'Kartochka', value: String(detail.products.length) },
    { label: 'Qator', value: String(detail.rowCount) },
    { label: 'Shablon', value: detail.templateVersion },
    { label: 'Fayl hajmi', value: formatBytes(detail.fileBytes) },
    {
      label: 'Tasdiqlandi',
      value: detail.confirmedAt ? formatDateTime(detail.confirmedAt) : '—',
    },
    {
      label: 'Boshlandi',
      value: detail.startedAt ? formatDateTime(detail.startedAt) : '—',
    },
    {
      label: 'Tugadi',
      value: detail.completedAt ? formatDateTime(detail.completedAt) : '—',
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild variant="ghost" size="sm" className="-ml-3">
          <Link href={ROUTES.publishJobs}>
            <ArrowLeft />
            Eksportlar
          </Link>
        </Button>

        <ExportStatusBadge status={detail.status} />

        <div className="ml-auto flex flex-wrap items-center gap-2">
          {isFailed ? (
            <Button
              variant="outline"
              loading={isRetrying}
              onClick={() => void runRetry()}
            >
              {isRetrying ? null : <RotateCw />}
              Qayta urinish
            </Button>
          ) : null}
          {isDone ? <DownloadExportButton exportId={detail.id} /> : null}
        </div>
      </div>

      {isActive ? (
        <Card className="gap-0 p-5">
          <div className="flex items-center gap-2.5">
            <Loader2 className="size-4 animate-spin text-icon-accent" />
            <p className="font-semibold">Fayl tayyorlanmoqda</p>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Bu bir necha soniya oladi. Sahifani yopsangiz ham jarayon davom
            etadi — keyinroq eksportlar ro‘yxatidan qaytib kelishingiz mumkin.
          </p>
        </Card>
      ) : null}

      {isFailed ? (
        <Alert variant="destructive">
          <OctagonX />
          <AlertTitle>Fayl yaratilmadi</AlertTitle>
          <AlertDescription>
            {detail.errorMessage ??
              'Noma’lum xato. Qayta urinib ko‘ring — tasdiq qaytadan so‘ralmaydi.'}
          </AlertDescription>
        </Alert>
      ) : null}

      {isDone ? (
        <Alert variant="success">
          <CircleCheck />
          <AlertTitle>
            {detail.fileName ?? 'Fayl'} tayyor — endi Uzum‘ga yuklang
          </AlertTitle>
          <AlertDescription>
            <ol className="list-inside list-decimal space-y-1">
              <li>Faylni yuklab oling.</li>
              <li>
                Uzum shaxsiy kabinetida «Массовое создание товаров» bo‘limini
                oching va faylni yuklang.
              </li>
              <li>
                Uzum kartochkalarni yaratgach, quyidagi sinxronizatsiyani ishga
                tushiring — SKU‘lar bog‘lanadi va holat «Uzum‘da» bo‘ladi.
              </li>
            </ol>
            <SyncUzumButton />
          </AlertDescription>
        </Alert>
      ) : null}

      <Card className="gap-0 py-0">
        <CardHeader className="border-b px-5 py-4">
          <CardTitle className="text-base">Eksport tafsilotlari</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-x-6 gap-y-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <p className="text-xs font-semibold tracking-wider text-muted-foreground/70 uppercase">
                {fact.label}
              </p>
              <p className="mt-1.5 truncate font-semibold tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="gap-0 overflow-hidden py-0">
        <CardHeader className="border-b px-5 py-4">
          <CardTitle className="text-base">
            Faylga kirgan kartochkalar
          </CardTitle>
        </CardHeader>

        <ul className="divide-y">
          {detail.products.map((product) => (
            <li
              key={product.id}
              className="flex items-center gap-4 px-5 py-3.5"
            >
              <Upload className="size-4 shrink-0 text-muted-foreground/70" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {product.titleRu ?? product.skuGroupKey}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {product.skuGroupKey}
                </p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {product.rowCount} qator
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
