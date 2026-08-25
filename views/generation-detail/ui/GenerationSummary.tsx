'use client';

import {
  ASPECT_RATIO_OPTIONS,
  FIDELITY_OPTIONS,
  FORMAT_OPTIONS,
  LANGUAGE_OPTIONS,
  type GenerationRequestDetail,
} from '@/entities/generation';
import { formatDateTime } from '@/shared/lib/format';
import { Card, CardHeader, CardTitle } from '@/shared/ui';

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
    <Card className="h-fit gap-0 overflow-hidden py-0">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="text-base">So‘rov tafsilotlari</CardTitle>
      </CardHeader>

      <dl className="divide-y">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 px-5 py-3"
          >
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="text-right text-sm font-medium tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>

      {settings.description || settings.ctaText ? (
        <div className="space-y-4 border-t px-5 py-4">
          {settings.description ? (
            <div>
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Tavsif
              </p>
              <p className="mt-2 text-sm leading-relaxed">
                {settings.description}
              </p>
            </div>
          ) : null}

          {settings.ctaText ? (
            <div>
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                CTA matni
              </p>
              <p className="mt-2 text-sm">{settings.ctaText}</p>
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
