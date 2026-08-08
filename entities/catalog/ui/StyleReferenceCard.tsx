'use client';

import { Check } from 'lucide-react';

import { cn } from '@/shared/lib/cn';
import type { StyleReference } from '../model/types';

/**
 * Referens dizayn kartochkasi.
 *
 * Faqat ko'rinish: tanlash mantig'i uni ishlatuvchi feature'da.
 */
export function StyleReferenceCard({
  style,
  selected = false,
  onSelect,
}: {
  style: StyleReference;
  selected?: boolean;
  onSelect?: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(style.id)}
      aria-pressed={selected}
      className={cn(
        'group relative overflow-hidden rounded-xl text-left transition-colors',
        selected
          ? 'border-2 border-primary'
          : 'border border-border hover:border-border-strong',
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-chip">
        {/* Presigned URL — Next Image optimizatsiyasi bu yerda ortiqcha
            (havola muddatli va domen o'zgaruvchan). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={style.previewUrl}
          alt={style.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {selected ? (
          <span className="absolute top-2 right-2 flex size-5.5 items-center justify-center rounded-full bg-primary text-white">
            <Check className="size-3" strokeWidth={3} />
          </span>
        ) : null}
      </div>

      <div className="bg-elevated px-3 py-2.5">
        <p
          className={cn(
            'truncate text-xs',
            selected ? 'font-bold' : 'font-semibold text-muted-foreground',
          )}
        >
          {style.title}
        </p>
        <p className="mt-0.5 truncate text-2xs text-muted-foreground/70">
          {style.category?.name ?? 'Umumiy uslub'}
        </p>
      </div>
    </button>
  );
}
