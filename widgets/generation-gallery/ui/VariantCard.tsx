'use client';

import { Download, Quote } from 'lucide-react';
import { useState } from 'react';

import {
  GENERATION_IMAGE_STATUS,
  GenerationImagePreview,
  type ImageAspectRatio,
} from '@/entities/generation';
import { EditImageDialog } from '@/features/generation-image-edit';
import { SelectImageButton } from '@/features/generation-image-select';
import { cn } from '@/shared/lib/cn';
import { Alert, Badge } from '@/shared/ui';
import type { VariantGroup } from '../model/group-by-variant';

export function VariantCard({
  requestId,
  group,
  aspectRatio,
}: {
  requestId: string;
  group: VariantGroup;
  aspectRatio: ImageAspectRatio;
}) {
  // Sukut bo'yicha eng oxirgi versiya ko'rsatiladi.
  const [versionIndex, setVersionIndex] = useState(group.versions.length - 1);

  const image =
    group.versions[Math.min(versionIndex, group.versions.length - 1)] ??
    group.versions[group.versions.length - 1];

  if (!image) return null;

  const isReady = image.status === GENERATION_IMAGE_STATUS.COMPLETED;
  const isFailed = image.status === GENERATION_IMAGE_STATUS.FAILED;

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl bg-white ring-1 transition',
        image.isSelected
          ? 'ring-2 ring-emerald-500'
          : 'ring-slate-200/80',
      )}
    >
      <div className="relative">
        <GenerationImagePreview
          requestId={requestId}
          image={image}
          aspectRatio={aspectRatio}
        />

        <div className="absolute top-2 left-2 flex items-center gap-1.5">
          <Badge tone="neutral" className="bg-white/90 backdrop-blur-sm">
            Variant {group.position + 1}
          </Badge>
          {image.isSelected ? <Badge tone="success">Asosiy</Badge> : null}
        </div>

        {isReady && image.url ? (
          <a
            href={image.url}
            download
            target="_blank"
            rel="noreferrer"
            title="Yuklab olish"
            aria-label="Yuklab olish"
            className="absolute top-2 right-2 rounded-lg bg-white/90 p-1.5 text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-blue-600"
          >
            <Download className="size-4" />
          </a>
        ) : null}
      </div>

      <div className="space-y-3 p-3.5">
        {group.versions.length > 1 ? (
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-1 text-[12px] text-slate-400">Versiya:</span>
            {group.versions.map((version, index) => (
              <button
                key={version.id}
                type="button"
                onClick={() => {
                  setVersionIndex(index);
                }}
                aria-pressed={index === versionIndex}
                className={cn(
                  'rounded-md px-2 py-0.5 text-[12px] font-medium tabular-nums transition-colors',
                  index === versionIndex
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
                )}
              >
                v{version.version}
              </button>
            ))}
          </div>
        ) : null}

        {image.editPrompt ? (
          <p className="flex gap-1.5 text-[12.5px] leading-relaxed text-slate-500">
            <Quote className="mt-0.5 size-3 shrink-0 text-slate-300" />
            <span className="line-clamp-2">{image.editPrompt}</span>
          </p>
        ) : null}

        {isFailed && image.errorMessage ? (
          <Alert tone="error">{image.errorMessage}</Alert>
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          <SelectImageButton
            requestId={requestId}
            imageId={image.id}
            isSelected={image.isSelected}
            disabled={!isReady}
          />
          <EditImageDialog
            requestId={requestId}
            imageId={image.id}
            disabled={!isReady}
          />
        </div>
      </div>
    </div>
  );
}
