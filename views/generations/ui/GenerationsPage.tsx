'use client';

import {
  ChevronLeft,
  ChevronRight,
  OctagonX,
  Plus,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import {
  ACTIVE_GENERATION_STATUSES,
  GENERATION_STATUS,
  GenerationStatusBadge,
  useListGenerationRequestsQuery,
  type GenerationStatus,
} from '@/entities/generation';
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
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/shared/ui';

const PAGE_SIZE = 20;

const FILTERS: { value: GenerationStatus | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'Hammasi' },
  { value: GENERATION_STATUS.PROCESSING, label: 'Ishlanmoqda' },
  { value: GENERATION_STATUS.COMPLETED, label: 'Tayyor' },
  { value: GENERATION_STATUS.PARTIAL, label: 'Qisman' },
  { value: GENERATION_STATUS.FAILED, label: 'Xato' },
  { value: GENERATION_STATUS.CANCELLED, label: 'Bekor qilingan' },
];

export function GenerationsPage() {
  const [filter, setFilter] = useState<GenerationStatus | 'ALL'>('ALL');
  const [page, setPage] = useState(0);

  const args = {
    take: PAGE_SIZE,
    skip: page * PAGE_SIZE,
    ...(filter === 'ALL' ? {} : { status: filter }),
  };

  const query = useListGenerationRequestsQuery(args);

  const hasActive = (query.data?.items ?? []).some((item) =>
    ACTIVE_GENERATION_STATUSES.includes(item.status),
  );

  // Faol so'rov bo'lsa ro'yxat o'zi yangilanib turadi.
  useListGenerationRequestsQuery(args, {
    skip: !hasActive,
    pollingInterval: 5000,
  });

  const total = query.data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          value={filter}
          onValueChange={(value) => {
            setFilter(value as GenerationStatus | 'ALL');
            setPage(0);
          }}
        >
          <TabsList variant="chip" className="flex-wrap">
            {FILTERS.map((item) => (
              <TabsTrigger key={item.value} value={item.value}>
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <Button asChild className="gap-2">
          <Link href={ROUTES.generationNew}>
            <Plus className="size-4" />
            Yangi generatsiya
          </Link>
        </Button>
      </div>

      <Card className="gap-0 overflow-hidden py-0">
        {query.error ? (
          <CardContent className="p-6">
            <Alert variant="destructive">
              <OctagonX className="size-4" />
              <AlertDescription>
                <p>{getApiErrorMessage(query.error)}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => void query.refetch()}
                >
                  Qayta urinish
                </Button>
              </AlertDescription>
            </Alert>
          </CardContent>
        ) : query.isLoading ? (
          <ul className="divide-y">
            {Array.from({ length: 6 }).map((_, index) => (
              <li key={index} className="flex items-center gap-4 px-6 py-4">
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-4 w-16" />
              </li>
            ))}
          </ul>
        ) : (query.data?.items.length ?? 0) === 0 ? (
          <EmptyState
            icon={<Sparkles />}
            title={
              filter === 'ALL'
                ? 'Hali generatsiya yo‘q'
                : 'Bu holatda so‘rov yo‘q'
            }
            description={
              filter === 'ALL'
                ? 'Mahsulot rasmini yuklab, birinchi kartochkani generatsiya qiling.'
                : 'Boshqa filtrni tanlab ko‘ring.'
            }
            action={
              filter === 'ALL' ? (
                <Button asChild>
                  <Link href={ROUTES.generationNew}>
                    <Plus />
                    Yangi generatsiya
                  </Link>
                </Button>
              ) : null
            }
          />
        ) : (
          <ul className="divide-y">
            {query.data?.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`${ROUTES.generations}/${item.id}`}
                  className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-muted/50"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {item.category?.name ?? 'Kategoriyasiz'}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {item.totalImages} ta variant
                      {item.errorMessage ? ` · ${item.errorMessage}` : ''}
                    </p>
                  </div>

                  <GenerationStatusBadge status={item.status} />

                  <span className="w-28 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
                    {formatRelative(item.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {pageCount > 1 ? (
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground tabular-nums">
            {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, total)} /{' '}
            {total}
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 0}
              onClick={() => {
                setPage((value) => Math.max(0, value - 1));
              }}
            >
              <ChevronLeft className="size-4" />
              Oldingi
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= pageCount - 1}
              onClick={() => {
                setPage((value) => Math.min(pageCount - 1, value + 1));
              }}
            >
              Keyingisi
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
