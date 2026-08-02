'use client';

import { ImageOff } from 'lucide-react';

import type { GenerationImage, ImageAspectRatio } from '@/entities/generation';
import { EmptyState } from '@/shared/ui';
import { groupByVariant } from '../model/group-by-variant';
import { VariantCard } from './VariantCard';

export function GenerationGallery({
  requestId,
  images,
  aspectRatio,
}: {
  requestId: string;
  images: GenerationImage[];
  aspectRatio: ImageAspectRatio;
}) {
  const groups = groupByVariant(images);

  if (groups.length === 0) {
    return (
      <EmptyState
        icon={<ImageOff className="size-5" />}
        title="Variantlar yo‘q"
        description="Bu so‘rov uchun hali birorta rasm yaratilmagan."
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => (
        <VariantCard
          key={group.position}
          requestId={requestId}
          group={group}
          aspectRatio={aspectRatio}
        />
      ))}
    </div>
  );
}
