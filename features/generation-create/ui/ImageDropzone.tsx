'use client';

import { ImagePlus, Replace, X } from 'lucide-react';
import { useRef, useState, type DragEvent } from 'react';

import { ACCEPTED_IMAGE_MIME, MAX_UPLOAD_BYTES } from '@/entities/generation';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui';

const MAX_MB = Math.round(MAX_UPLOAD_BYTES / (1024 * 1024));

export function ImageDropzone({
  file,
  previewUrl,
  onSelect,
  invalid = false,
}: {
  file: File | null;
  previewUrl: string | null;
  onSelect: (file: File | null) => void;
  invalid?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);

    const dropped = event.dataTransfer.files[0];
    if (dropped) onSelect(dropped);
  }

  if (file && previewUrl) {
    return (
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="relative bg-muted">
          {/* Blob havolasi — Next Image optimizatsiyasi qo'llanmaydi. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Yuklangan mahsulot rasmi"
            className="max-h-72 w-full object-contain"
          />
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            onClick={() => {
              onSelect(null);
            }}
            aria-label="Rasmni olib tashlash"
            className="absolute top-2 right-2 hover:text-destructive"
          >
            <X />
          </Button>
        </div>

        <div className="flex items-center gap-3 px-3.5 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="text-xs text-muted-foreground tabular-nums">
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => inputRef.current?.click()}
            className="text-primary hover:text-primary"
          >
            <Replace />
            Almashtirish
          </Button>
        </div>

        <HiddenInput ref={inputRef} onSelect={onSelect} />
      </div>
    );
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => {
        setDragging(false);
      }}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors',
        dragging
          ? 'border-primary bg-primary/8'
          : 'border-border bg-muted/40 hover:bg-muted/70',
        invalid && 'border-destructive/50 bg-destructive/5',
      )}
    >
      <span className="mb-3 flex size-11 items-center justify-center rounded-lg border bg-card text-muted-foreground">
        <ImagePlus className="size-5" />
      </span>
      <p className="text-sm font-medium">Mahsulot rasmini yuklang</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Bosing yoki faylni shu yerga tashlang
      </p>
      <p className="mt-2 text-xs text-muted-foreground">
        PNG, JPEG yoki WebP · {MAX_MB} MB gacha
      </p>

      <HiddenInput ref={inputRef} onSelect={onSelect} />
    </div>
  );
}

function HiddenInput({
  ref,
  onSelect,
}: {
  ref: React.RefObject<HTMLInputElement | null>;
  onSelect: (file: File | null) => void;
}) {
  return (
    <input
      ref={ref}
      type="file"
      accept={ACCEPTED_IMAGE_MIME.join(',')}
      className="hidden"
      onClick={(event) => {
        // Bir xil faylni qayta tanlash ham `change` hodisasini bersin.
        event.currentTarget.value = '';
        event.stopPropagation();
      }}
      onChange={(event) => {
        const selected = event.target.files?.[0] ?? null;
        if (selected) onSelect(selected);
      }}
    />
  );
}
