'use client';

import {
  ASPECT_RATIO_OPTIONS,
  FIDELITY_OPTIONS,
  FORMAT_OPTIONS,
  LANGUAGE_OPTIONS,
  type GenerationRequestDetail,
} from '@/entities/generation';
import { formatDateTime } from '@/shared/lib/format';
import { Card, CardHeader } from '@/shared/ui';

function labelOf<T extends string>(
  options: readonly { value: T; label: string }[],
  value: T,
): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

export function GenerationSummary({
  detail,
}: {
  detail: GenerationRequestDetail;
}) {
  const { settings } = detail;

  const rows: { label: string; value: string }[] = [
    { label: 'Kategoriya', value: detail.category?.name ?? '—' },
    { label: 'Referens dizayn', value: detail.styleReference?.title ?? 'Uslubsiz' },
    { label: 'Variantlar', value: String(settings.imageCount) },
    {
      label: 'Nisbat',
      value: labelOf(ASPECT_RATIO_OPTIONS, settings.aspectRatio),
    },
    { label: 'Format', value: labelOf(FORMAT_OPTIONS, settings.format) },
    { label: 'Matn tili', value: labelOf(LANGUAGE_OPTIONS, settings.language) },
    {
      label: 'Sodiqlik',
      value: labelOf(FIDELITY_OPTIONS, settings.fidelity),
    },
    { label: 'Yaratildi', value: formatDateTime(detail.createdAt) },
    {
      label: 'Urinishlar',
      value: `${detail.attemptsUsed} / ${detail.attemptsLimit}`,
    },
  ];

  return (
    <Card>
      <CardHeader title="So‘rov tafsilotlari" />

      <dl className="divide-y divide-slate-100">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 px-5 py-2.5"
          >
            <dt className="text-[13px] text-slate-500">{row.label}</dt>
            <dd className="text-right text-[13px] font-medium text-slate-900">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {settings.description || settings.ctaText ? (
        <div className="space-y-3 border-t border-slate-100 px-5 py-4">
          {settings.description ? (
            <div>
              <p className="text-[12px] font-semibold tracking-wider text-slate-400 uppercase">
                Tavsif
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-700">
                {settings.description}
              </p>
            </div>
          ) : null}

          {settings.ctaText ? (
            <div>
              <p className="text-[12px] font-semibold tracking-wider text-slate-400 uppercase">
                CTA matni
              </p>
              <p className="mt-1 text-[13px] text-slate-700">
                {settings.ctaText}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
