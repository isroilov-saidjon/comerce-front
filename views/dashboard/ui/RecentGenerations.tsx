'use client';

import { Plus, RefreshCw, Sparkles } from 'lucide-react';
import Link from 'next/link';

import {
  GenerationStatusBadge,
  type GenerationRequestListItem,
} from '@/entities/generation';
import { getApiErrorMessage, type ApiError } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { formatRelative } from '@/shared/lib/format';
import {
  Alert,
  Button,
  Card,
  CardHeader,
  EmptyState,
  Skeleton,
} from '@/shared/ui';

export function RecentGenerations({
  items,
  isLoading,
  isFetching,
  error,
  isLive,
  onRetry,
}: {
  items: GenerationRequestListItem[];
  isLoading: boolean;
  isFetching: boolean;
  error: ApiError;
  isLive: boolean;
  onRetry: () => void;
}) {
  return (
    <Card>
      <CardHeader
        title="So‘nggi generatsiyalar"
        description={
          isLive ? 'Jonli yangilanmoqda' : 'Oxirgi so‘rovlaringiz'
        }
        action={
          <Button
            variant="ghost"
            size="sm"
            onClick={onRetry}
            loading={isFetching && !isLoading}
            icon={<RefreshCw className="size-3.5" />}
          >
            Yangilash
          </Button>
        }
      />

      {error ? (
        <div className="p-4">
          <Alert
            tone="error"
            action={
              <Button variant="secondary" size="sm" onClick={onRetry}>
                Qayta urinish
              </Button>
            }
          >
            {getApiErrorMessage(error)}
          </Alert>
        </div>
      ) : isLoading ? (
        <ul className="divide-y divide-slate-100">
          {Array.from({ length: 4 }).map((_, index) => (
            <li key={index} className="flex items-center gap-4 px-5 py-3.5">
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-5 w-24 rounded-full" />
              <Skeleton className="h-4 w-16" />
            </li>
          ))}
        </ul>
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Sparkles className="size-5" />}
          title="Hali generatsiya yo‘q"
          description="Mahsulot rasmini yuklab, birinchi kartochkani generatsiya qiling."
          action={
            <Link
              href={ROUTES.generationNew}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="size-4" />
              Yangi generatsiya
            </Link>
          }
        />
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`${ROUTES.generations}/${item.id}`}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-slate-50/70"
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
  );
}
