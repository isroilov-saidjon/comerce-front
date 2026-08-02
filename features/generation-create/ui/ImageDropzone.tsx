'use client';

import { ImagePlus, Replace, X } from 'lucide-react';
import { useRef, useState, type DragEvent } from 'react';

import { ACCEPTED_IMAGE_MIME, MAX_UPLOAD_BYTES } from '@/entities/generation';
import { cn } from '@/shared/lib/cn';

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
      <div className="overflow-hidden rounded-xl ring-1 ring-slate-200">
        <div className="relative bg-slate-100">
          {/* Blob havolasi — Next Image optimizatsiyasi qo'llanmaydi. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Yuklangan mahsulot rasmi"
            className="max-h-72 w-full object-contain"
          />
          <button
            type="button"
            onClick={() => {
              onSelect(null);
            }}
            aria-label="Rasmni olib tashlash"
            className="absolute top-2 right-2 rounded-lg bg-white/90 p-1.5 text-slate-600 shadow-sm transition-colors hover:bg-white hover:text-rose-600"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-white px-3.5 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-slate-900">
              {file.name}
            </p>
            <p className="text-[12px] text-slate-500 tabular-nums">
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-blue-600 transition-colors hover:bg-blue-50"
          >
            <Replace className="size-3.5" />
            Almashtirish
          </button>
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
        'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors',
        dragging
          ? 'border-blue-400 bg-blue-50/60'
          : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-50',
        invalid && 'border-rose-300 bg-rose-50/40',
      )}
    >
      <span className="mb-3 flex size-11 items-center justify-center rounded-xl bg-white text-slate-400 ring-1 ring-slate-200">
        <ImagePlus className="size-5" />
      </span>
      <p className="text-sm font-medium text-slate-900">
        Mahsulot rasmini yuklang
      </p>
      <p className="mt-1 text-[13px] text-slate-500">
        Bosing yoki faylni shu yerga tashlang
      </p>
      <p className="mt-2 text-[12px] text-slate-400">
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
