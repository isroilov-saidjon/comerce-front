'use client';

import { Ban, FolderTree, Palette } from 'lucide-react';

import { StyleReferenceCard, useListCategoriesQuery, useListStylesQuery } from '@/entities/catalog';
import { getApiErrorMessage } from '@/shared/api';
import { cn } from '@/shared/lib/cn';
import { Alert, Button, EmptyState, Field, Skeleton } from '@/shared/ui';
import type { WizardState } from '../model/use-generation-wizard';

export function StepStyle({
  state,
  errors,
  onCategorySelect,
  onChange,
}: {
  state: WizardState;
  errors: Record<string, string>;
  onCategorySelect: (categoryId: string) => void;
  onChange: (changes: Partial<WizardState>) => void;
}) {
  const categories = useListCategoriesQuery({ activeOnly: true });

  const styles = useListStylesQuery(
    { categoryId: state.categoryId ?? undefined, activeOnly: true },
    { skip: !state.categoryId },
  );

  return (
    <div className="space-y-6">
      <Field
        label="Kategoriya"
        required
        error={errors.categoryId || null}
        hint="Uslublar ro‘yxati kategoriya bo‘yicha filtrlanadi."
      >
        {categories.isLoading ? (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-9 w-32 rounded-xl" />
            ))}
          </div>
        ) : categories.error ? (
          <Alert
            tone="error"
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => void categories.refetch()}
              >
                Qayta urinish
              </Button>
            }
          >
            {getApiErrorMessage(categories.error)}
          </Alert>
        ) : (categories.data?.items.length ?? 0) === 0 ? (
          <Alert tone="warning" title="Kategoriya yo‘q">
            Generatsiya uchun avval kategoriya qo‘shilishi kerak.
          </Alert>
        ) : (
          <div className="flex flex-wrap gap-2">
            {categories.data?.items.map((category) => {
              const selected = state.categoryId === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    onCategorySelect(category.id);
                  }}
                  aria-pressed={selected}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors',
                    selected
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50',
                  )}
                >
                  <FolderTree
                    className={cn(
                      'size-3.5',
                      selected ? 'text-white/80' : 'text-slate-400',
                    )}
                  />
                  {category.name}
                </button>
              );
            })}
          </div>
        )}
      </Field>

      <Field
        label="Referens dizayn"
        hint="Ixtiyoriy — tanlansa, natija shu uslubga yaqin bo‘ladi."
      >
        {!state.categoryId ? (
          <div className="rounded-xl bg-slate-50 px-4 py-8 text-center text-[13px] text-slate-500 ring-1 ring-slate-200">
            Avval kategoriyani tanlang
          </div>
        ) : styles.isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="aspect-[3/4] rounded-xl" />
            ))}
          </div>
        ) : styles.error ? (
          <Alert
            tone="error"
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => void styles.refetch()}
              >
                Qayta urinish
              </Button>
            }
          >
            {getApiErrorMessage(styles.error)}
          </Alert>
        ) : (styles.data?.items.length ?? 0) === 0 ? (
          <div className="rounded-xl bg-slate-50 ring-1 ring-slate-200">
            <EmptyState
              icon={<Palette className="size-5" />}
              title="Bu kategoriyada uslub yo‘q"
              description="Uslubsiz davom etishingiz mumkin — model faqat mahsulot rasmi va tavsifiga tayanadi."
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => {
                onChange({ styleReferenceId: null });
              }}
              aria-pressed={state.styleReferenceId === null}
              className={cn(
                'flex flex-col items-center justify-center gap-2 rounded-xl bg-white px-3 py-6 text-center transition',
                'ring-1 ring-slate-200 hover:ring-slate-300',
                state.styleReferenceId === null &&
                  'ring-2 ring-blue-600 hover:ring-blue-600',
              )}
            >
              <Ban className="size-5 text-slate-400" />
              <span className="text-[13px] font-medium text-slate-900">
                Uslubsiz
              </span>
              <span className="text-[12px] text-slate-500">
                Referens ishlatilmaydi
              </span>
            </button>

            {styles.data?.items.map((style) => (
              <StyleReferenceCard
                key={style.id}
                style={style}
                selected={state.styleReferenceId === style.id}
                onSelect={(id) => {
                  onChange({ styleReferenceId: id });
                }}
              />
            ))}
          </div>
        )}
      </Field>
    </div>
  );
}
