'use client';

import { OctagonX, Plus, RefreshCw, Sparkles } from 'lucide-react';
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
  AlertDescription,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="text-base">So‘nggi generatsiyalar</CardTitle>
        <CardDescription className="text-sm">
          {isLive ? 'Jonli yangilanmoqda' : 'Oxirgi so‘rovlaringiz'}
        </CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="sm"
            onClick={onRetry}
            loading={isFetching && !isLoading}
          >
            {isFetching && !isLoading ? null : <RefreshCw />}
            Yangilash
          </Button>
        </CardAction>
      </CardHeader>

      {error ? (
        <CardContent className="p-4">
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>
              <p>{getApiErrorMessage(error)}</p>
              <Button variant="outline" size="sm" onClick={onRetry}>
                Qayta urinish
              </Button>
            </AlertDescription>
          </Alert>
        </CardContent>
      ) : isLoading ? (
        <ul className="divide-y">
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
          icon={<Sparkles />}
          title="Hali generatsiya yo‘q"
          description="Mahsulot rasmini yuklab, birinchi kartochkani generatsiya qiling."
          action={
            <Button asChild>
              <Link href={ROUTES.generationNew}>
                <Plus />
                Yangi generatsiya
              </Link>
            </Button>
          }
        />
      ) : (
        <ul className="divide-y">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`${ROUTES.generations}/${item.id}`}
                className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-muted/60"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {item.category?.name ?? 'Kategoriyasiz'}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {item.totalImages} ta variant
                    {item.errorMessage ? ` · ${item.errorMessage}` : ''}
                  </p>
                </div>

                <GenerationStatusBadge status={item.status} />

                <span className="w-24 shrink-0 text-right text-xs text-muted-foreground tabular-nums">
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
