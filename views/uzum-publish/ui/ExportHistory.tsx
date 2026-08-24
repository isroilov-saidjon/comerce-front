'use client';

import { FileSpreadsheet, OctagonX } from 'lucide-react';
import Link from 'next/link';

import {
  ACTIVE_EXPORT_STATUSES,
  ExportStatusBadge,
  useListExportsQuery,
} from '@/entities/uzum-export';
import { getApiErrorMessage } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { formatRelative } from '@/shared/lib/format';
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  EmptyState,
  Skeleton,
} from '@/shared/ui';

const PAGE_SIZE = 20;

export function ExportHistory() {
  const query = useListExportsQuery({ take: PAGE_SIZE });

  const hasActive = (query.data?.items ?? []).some((item) =>
    ACTIVE_EXPORT_STATUSES.includes(item.status),
  );

  // Job asinxron — tugamaganlari bo'lsa ro'yxat o'zi yangilanib turadi.
  useListExportsQuery(
    { take: PAGE_SIZE },
    { skip: !hasActive, pollingInterval: 4000 },
  );

  return (
    <Card className="gap-0 overflow-hidden py-0">
      {query.error ? (
        <CardContent className="p-4">
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>
              <p>{getApiErrorMessage(query.error)}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void query.refetch()}
              >
                Qayta urinish
              </Button>
            </AlertDescription>
          </Alert>
        </CardContent>
      ) : query.isLoading ? (
        <ul className="divide-y">
          {Array.from({ length: 4 }).map((_, index) => (
            <li key={index} className="flex items-center gap-4 px-5 py-4">
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-5 w-24 rounded-full" />
              <Skeleton className="h-4 w-16" />
            </li>
          ))}
        </ul>
      ) : (query.data?.items.length ?? 0) === 0 ? (
        <EmptyState
          icon={<FileSpreadsheet />}
          title="Hali eksport yo‘q"
          description="Kartochkalarni tanlab, Uzum uchun ommaviy yuklash faylini yarating."
        />
      ) : (
        <ul className="divide-y">
          {query.data?.items.map((job) => (
            <li key={job.id}>
              <Link
                href={`${ROUTES.publishJobs}/${job.id}`}
                className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/60"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">
                    {job.fileName ?? `Eksport · ${job.productCount} kartochka`}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {job.productCount} kartochka · {job.rowCount} qator
                    {job.errorMessage ? ` · ${job.errorMessage}` : ''}
                  </p>
                </div>

                <ExportStatusBadge status={job.status} />

                <span className="w-24 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                  {formatRelative(job.createdAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
