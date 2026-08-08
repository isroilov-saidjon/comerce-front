'use client';

import { Download, OctagonX, Quote } from 'lucide-react';
import { useState } from 'react';

import {
  GENERATION_IMAGE_STATUS,
  GenerationImagePreview,
  type ImageAspectRatio,
} from '@/entities/generation';
import { EditImageDialog } from '@/features/generation-image-edit';
import { SelectImageButton } from '@/features/generation-image-select';
import { cn } from '@/shared/lib/cn';
import {
  Alert,
  AlertDescription,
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

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl bg-elevated transition-colors',
        image.isSelected
          ? 'border-2 border-primary'
          : 'border border-border hover:border-border-strong',
      )}
    >
      <div className="relative">
        <GenerationImagePreview
          requestId={requestId}
          image={image}
          aspectRatio={aspectRatio}
        />

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <Badge variant="muted" className="bg-background/85 backdrop-blur-sm">
            Variant {group.position + 1}
          </Badge>
        </div>

        {image.isSelected ? (
          <Badge className="absolute top-2.5 right-2.5 bg-primary text-white">
            Asosiy
          </Badge>
        ) : null}

        {/* Yuklab olish pastda — yuqori o'ng burchakni "Asosiy" nishoni oladi. */}
        {isReady && image.url ? (
          <Button
            asChild
            variant="outline"
            size="icon-sm"
            className="absolute right-2.5 bottom-2.5 border-border bg-background/85 backdrop-blur-sm hover:text-icon-accent"
          >
            <a
              href={image.url}
              download
              target="_blank"
              rel="noreferrer"
              title="Yuklab olish"
              aria-label="Yuklab olish"
            >
              <Download />
            </a>
          </Button>
        ) : null}
      </div>

      <div className="space-y-3 p-3.5">
        {group.versions.length > 1 ? (
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-1 text-xs text-muted-foreground">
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
                  className="h-6 px-2 text-xs tabular-nums"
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

        {isFailed && image.errorMessage ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>{image.errorMessage}</AlertDescription>
          </Alert>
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
