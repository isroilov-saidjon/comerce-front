'use client';

import { ImageOff, Loader2 } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/shared/lib/cn';
import { useLazyGetGenerationImageUrlQuery } from '../api/generation-api';
import { ASPECT_RATIO_CSS } from '../model/settings-options';
import {
  GENERATION_IMAGE_STATUS,
  type GenerationImage,
  type ImageAspectRatio,
} from '../model/types';

/**
 * Generatsiya natijasi rasmi.
 *
 * Havola muddatli (backend presigned URL, ~15 daqiqa). Sahifa uzoq ochiq
 * qolsa havola eskiradi — shuning uchun `onError`da maxsus endpoint orqali
 * yangi havola olinadi va bir marta qayta urinib ko'riladi.
 */
export function GenerationImagePreview({
  requestId,
  image,
  aspectRatio,
  className,
}: {
  requestId: string;
  image: GenerationImage;
  aspectRatio: ImageAspectRatio;
  className?: string;
}) {
  const [refreshUrl] = useLazyGetGenerationImageUrlQuery();
  const [freshUrl, setFreshUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [retried, setRetried] = useState(false);

  const style = { aspectRatio: ASPECT_RATIO_CSS[aspectRatio] };
  const source = freshUrl ?? image.url;

  if (image.status === GENERATION_IMAGE_STATUS.PENDING) {
    return (
      <div
        style={style}
        className={cn('grid w-full place-items-center bg-muted', className)}
      >
        <span className="text-xs font-medium text-muted-foreground">Navbatda</span>
      </div>
    );
  }

  if (image.status === GENERATION_IMAGE_STATUS.PROCESSING) {
    return (
      <div
        style={style}
        className={cn(
          'grid w-full place-items-center bg-linear-to-br from-muted to-muted/60',
          className,
        )}
      >
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!source || failed) {
    return (
      <div
        style={style}
        className={cn(
          'grid w-full place-items-center gap-1.5 bg-muted px-4 text-center',
          className,
        )}
      >
        <ImageOff className="size-5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          {image.errorMessage ?? 'Rasm ko‘rsatilmadi'}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={source}
      alt={`Variant ${image.position}`}
      loading="lazy"
      style={style}
      onError={() => {
        if (retried) {
          setFailed(true);
          return;
        }

        setRetried(true);

        refreshUrl({ requestId, imageId: image.id })
          .unwrap()
          .then((result) => {
            setFreshUrl(result.url);
          })
          .catch(() => {
            setFailed(true);
          });
      }}
      className={cn('w-full bg-muted object-cover', className)}
    />
  );
}
