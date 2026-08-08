'use client';

import { Ban, FolderTree, OctagonX, Palette, TriangleAlert } from 'lucide-react';

import {
  StyleReferenceCard,
  useListCategoriesQuery,
  useListStylesQuery,
} from '@/entities/catalog';
import { getApiErrorMessage } from '@/shared/api';
import { cn } from '@/shared/lib/cn';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  EmptyState,
  Field,
  Skeleton,
  ToggleGroup,
  ToggleGroupItem,
} from '@/shared/ui';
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
              <Skeleton key={index} className="h-9 w-32 rounded-lg" />
            ))}
          </div>
        ) : categories.error ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>
              <p>{getApiErrorMessage(categories.error)}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void categories.refetch()}
              >
                Qayta urinish
              </Button>
            </AlertDescription>
          </Alert>
        ) : (categories.data?.items.length ?? 0) === 0 ? (
          <Alert variant="warning">
            <TriangleAlert />
            <AlertTitle>Kategoriya yo‘q</AlertTitle>
            <AlertDescription>
              Generatsiya uchun avval kategoriya qo‘shilishi kerak.
            </AlertDescription>
          </Alert>
        ) : (
          <ToggleGroup
            type="single"
            variant="outline"
            value={state.categoryId ?? ''}
            onValueChange={(value) => {
              if (value) onCategorySelect(value);
            }}
            className="flex-wrap justify-start"
          >
            {categories.data?.items.map((category) => (
              <ToggleGroupItem
                key={category.id}
                value={category.id}
                className="h-10 gap-2 px-3"
              >
                <FolderTree className="opacity-60" />
                {category.name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        )}
      </Field>

      <Field
        label="Referens dizayn"
        hint="Ixtiyoriy — tanlansa, natija shu uslubga yaqin bo‘ladi."
      >
        {!state.categoryId ? (
          <div className="rounded-lg border bg-muted/40 px-4 py-8 text-center text-sm text-muted-foreground">
            Avval kategoriyani tanlang
          </div>
        ) : styles.isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="aspect-[3/4] rounded-lg" />
            ))}
          </div>
        ) : styles.error ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>
              <p>{getApiErrorMessage(styles.error)}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void styles.refetch()}
              >
                Qayta urinish
              </Button>
            </AlertDescription>
          </Alert>
        ) : (styles.data?.items.length ?? 0) === 0 ? (
          <div className="rounded-lg border bg-muted/40">
            <EmptyState
              icon={<Palette />}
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
                'flex flex-col items-center justify-center gap-2 rounded-lg border bg-card px-3 py-6 text-center transition-colors',
                state.styleReferenceId === null
                  ? 'border-primary bg-primary/8'
                  : 'hover:bg-muted/60',
              )}
            >
              <Ban className="size-5 text-muted-foreground" />
              <span className="text-sm font-medium">Uslubsiz</span>
              <span className="text-xs text-muted-foreground">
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
