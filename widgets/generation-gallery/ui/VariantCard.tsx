'use client';

import { Bookmark, Download, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  GENERATION_IMAGE_STATUS,
  GenerationImagePreview,
  useSelectGenerationImageMutation,
  type ImageAspectRatio,
} from '@/entities/generation';
import { EditImageDialog } from '@/features/generation-image-edit';
import { cn } from '@/shared/lib/cn';
import {
  Badge,
  Button,
  ToggleGroup,
  ToggleGroupItem,
} from '@/shared/ui';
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
  const [selectImage, { isLoading: isSelecting }] = useSelectGenerationImageMutation();
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const bookmarkKey = `bookmarked-image-${image.id}`;
    const saved = localStorage.getItem(bookmarkKey);
    setIsBookmarked(saved === 'true');
  }, [image.id]);

  const handleBookmark = () => {
    if (!isReady) return;
    const newState = !isBookmarked;
    setIsBookmarked(newState);
    localStorage.setItem(`bookmarked-image-${image.id}`, String(newState));
  };

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl bg-elevated transition-all duration-200',
        image.isSelected
          ? 'border-2 border-primary shadow-sm'
          : 'border border-border hover:border-border-strong hover:shadow-sm',
      )}
    >
      <div className="relative">
        <GenerationImagePreview
          requestId={requestId}
          image={image}
          aspectRatio={aspectRatio}
        />

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <Badge variant="muted" className="bg-background/90 backdrop-blur-sm text-xs font-medium">
            Variant {group.position + 1}
          </Badge>
        </div>

        {isReady && (
          <Button
            variant="ghost"
            size="icon-xs"
            className="absolute top-3 right-3 hover:bg-background/80"
            onClick={handleBookmark}
          >
            <Bookmark 
              className={cn("size-4", isBookmarked && "text-yellow-500")} 
              fill={isBookmarked ? "currentColor" : "none"}
            />
          </Button>
        )}

        {/* Action buttons at bottom */}
        {isReady && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <EditImageDialog
              requestId={requestId}
              imageId={image.id}
            />
            {image.url ? (
              <Button
                asChild
                variant="outline"
                size="icon-sm"
                className="border-border/50 bg-background/90 backdrop-blur-sm hover:bg-background hover:text-icon-accent transition-colors"
              >
                <a
                  href={image.url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  title="Yuklab olish"
                  aria-label="Yuklab olish"
                >
                  <Download className="size-4" />
                </a>
              </Button>
            ) : null}
          </div>
        )}
      </div>

      {group.versions.length > 1 || image.editPrompt ? (
        <div className="space-y-3 p-4 border-t">
          {group.versions.length > 1 ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">
                Versiya:
              </span>
              <ToggleGroup
                type="single"
                size="sm"
                value={String(versionIndex)}
                onValueChange={(value) => {
                  if (value) setVersionIndex(Number(value));
                }}
              >
                {group.versions.map((version, index) => (
                  <ToggleGroupItem
                    key={version.id}
                    value={String(index)}
                    className="h-7 px-2.5 text-xs tabular-nums"
                  >
                    v{version.version}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          ) : null}

          {image.editPrompt ? (
            <p className="flex gap-1.5 text-xs leading-relaxed text-muted-foreground">
              <Quote className="mt-0.5 size-3 shrink-0 opacity-60" />
              <span className="line-clamp-2">{image.editPrompt}</span>
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
