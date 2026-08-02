'use client';

import { ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react';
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
import { cn } from '@/shared/lib/cn';
import { formatRelative } from '@/shared/lib/format';
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Skeleton,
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
    <div className="mx-auto w-full max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                setFilter(item.value);
                setPage(0);
              }}
              aria-pressed={filter === item.value}
              className={cn(
                'rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors',
                filter === item.value
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <Link
          href={ROUTES.generationNew}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-blue-700"
        >
          <Plus className="size-4" />
          Yangi generatsiya
        </Link>
      </div>

      <Card>
        {query.error ? (
          <div className="p-4">
            <Alert
              tone="error"
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void query.refetch()}
                >
                  Qayta urinish
                </Button>
              }
            >
              {getApiErrorMessage(query.error)}
            </Alert>
          </div>
        ) : query.isLoading ? (
          <ul className="divide-y divide-slate-100">
            {Array.from({ length: 6 }).map((_, index) => (
              <li key={index} className="flex items-center gap-4 px-5 py-4">
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-4 w-16" />
              </li>
            ))}
          </ul>
        ) : (query.data?.items.length ?? 0) === 0 ? (
          <EmptyState
            icon={<Sparkles className="size-5" />}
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
                <Link
                  href={ROUTES.generationNew}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  <Plus className="size-4" />
                  Yangi generatsiya
                </Link>
              ) : null
            }
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {query.data?.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`${ROUTES.generations}/${item.id}`}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50/70"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-medium text-slate-900">
                      {item.category?.name ?? 'Kategoriyasiz'}
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] text-slate-500">
                      {item.totalImages} ta variant
                      {item.errorMessage ? ` · ${item.errorMessage}` : ''}
                    </p>
                  </div>

                  <GenerationStatusBadge status={item.status} />

                  <span className="w-24 shrink-0 text-right text-[12.5px] text-slate-400 tabular-nums">
                    {formatRelative(item.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {pageCount > 1 ? (
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] text-slate-500 tabular-nums">
            {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, total)} /{' '}
            {total}
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={page === 0}
              icon={<ChevronLeft className="size-3.5" />}
              onClick={() => {
                setPage((value) => Math.max(0, value - 1));
              }}
            >
              Oldingi
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={page >= pageCount - 1}
              onClick={() => {
                setPage((value) => Math.min(pageCount - 1, value + 1));
              }}
            >
              Keyingisi
              <ChevronRight className="size-3.5" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
