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
        'group relative overflow-hidden rounded-xl bg-white text-left transition',
        'ring-1 ring-slate-200 hover:ring-slate-300',
        selected && 'ring-2 ring-blue-600 hover:ring-blue-600',
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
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
          <span className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
        ) : null}
      </div>

      <div className="px-3 py-2.5">
        <p className="truncate text-[13px] font-medium text-slate-900">
          {style.title}
        </p>
        <p className="mt-0.5 truncate text-[12px] text-slate-500">
          {style.category?.name ?? 'Umumiy uslub'}
        </p>
      </div>
    </button>
  );
}
