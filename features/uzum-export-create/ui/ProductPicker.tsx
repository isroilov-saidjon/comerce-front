'use client';

import { OctagonX, PackageSearch, Search } from 'lucide-react';
import { useState } from 'react';

import {
  EXPORTABLE_PRODUCT_STATUSES,
  ProductStatusBadge,
  useListProductsQuery,
  type ProductListItem,
  type ProductStatus,
} from '@/entities/product';
import { getApiErrorMessage } from '@/shared/api';
import { cn } from '@/shared/lib/cn';
import { formatRelative } from '@/shared/lib/format';
import {
  Alert,
  AlertDescription,
  Button,
  Checkbox,
  EmptyState,
  Input,
  Skeleton,
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/shared/ui';

const PAGE_SIZE = 20;

const FILTERS: { value: ProductStatus | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'Eksportga yaroqli' },
  ...EXPORTABLE_PRODUCT_STATUSES.map((status) => ({
    value: status,
    label: status === 'READY' ? 'Tayyor' : 'Fayl yaratilgan',
  })),
];

/**
 * Eksportga kartochka tanlash.
 *
 * Faqat `READY`/`EXPORTED` kartochkalar ko'rsatiladi — qoralama Uzum
 * validatsiyasidan o'tmaydi va eksportni bloklaydi.
 */
export function ProductPicker({
  isSelected,
  isSelectable,
  onToggle,
  lockedCategoryId,
}: {
  isSelected: (id: string) => boolean;
  isSelectable: (product: ProductListItem) => boolean;
  onToggle: (product: ProductListItem) => void;
  lockedCategoryId: number | null;
}) {
  const [filter, setFilter] = useState<ProductStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const query = useListProductsQuery({
    take: PAGE_SIZE,
    ...(filter === 'ALL' ? {} : { status: filter }),
    ...(search.trim() ? { search: search.trim() } : {}),
  });

  // Backend `status` filtri bitta qiymat oladi — "hammasi" holatida
  // eksportga yaroqsizlarni klientda ajratamiz.
  const items = (query.data?.items ?? []).filter((item) =>
    EXPORTABLE_PRODUCT_STATUSES.includes(item.status),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={filter}
          onValueChange={(value) => {
            setFilter(value as ProductStatus | 'ALL');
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

        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground/70" />
          <Input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
            }}
            placeholder="Nom yoki guruh kaliti"
            aria-label="Kartochka qidirish"
            className="pl-9"
          />
        </div>
      </div>

      {lockedCategoryId !== null ? (
        <p className="text-xs text-muted-foreground">
          Uzum bitta faylga faqat bitta kategoriyani qabul qiladi — boshqa
          kategoriyadagi kartochkalar tanlanmaydi.
        </p>
      ) : null}

      {query.error ? (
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
      ) : query.isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={<PackageSearch />}
          title="Eksportga tayyor kartochka yo‘q"
          description="Faqat validatsiyadan to‘liq o‘tgan (“Tayyor”) kartochkalar Uzum fayliga chiqadi."
        />
      ) : (
        <ul className="divide-y rounded-lg border">
          {items.map((product) => {
            const selected = isSelected(product.id);
            const selectable = isSelectable(product);
            const inputId = `product-${product.id}`;

            return (
              <li key={product.id}>
                <label
                  htmlFor={inputId}
                  className={cn(
                    'flex cursor-pointer items-center gap-3.5 px-4 py-3.5 transition-colors',
                    selected && 'bg-primary/8',
                    !selectable && 'cursor-not-allowed opacity-40',
                  )}
                >
                  <Checkbox
                    id={inputId}
                    checked={selected}
                    disabled={!selectable}
                    onCheckedChange={() => {
                      onToggle(product);
                    }}
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">
                      {product.titleRu ?? product.skuGroupKey}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {product.category?.title ?? 'Kategoriyasiz'} ·{' '}
                      {product.skuCount} SKU · {product.imageCount} rasm
                    </p>
                  </div>

                  <ProductStatusBadge status={product.status} />

                  <span className="hidden w-24 shrink-0 text-right text-xs text-muted-foreground tabular-nums sm:inline">
                    {formatRelative(product.updatedAt)}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}

      {(query.data?.total ?? 0) > items.length ? (
        <p className="text-xs text-muted-foreground/70">
          Jami {query.data?.total} tadan {items.length} tasi ko‘rsatilmoqda —
          ro‘yxatni qidiruv bilan toraytiring.
        </p>
      ) : null}
    </div>
  );
}
