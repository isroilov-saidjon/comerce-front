'use client';

import { Menu } from 'lucide-react';
import type { ReactNode } from 'react';

export function Topbar({
  title,
  description,
  actions,
  onOpenSidebar,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  onOpenSidebar: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center gap-3 border-b border-slate-200 bg-white/85 px-4 backdrop-blur-sm sm:px-6">
      <button
        type="button"
        onClick={onOpenSidebar}
        aria-label="Menyuni ochish"
        className="-ml-1 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <div className="min-w-0 flex-1 py-3">
        <h1 className="truncate text-[17px] leading-tight font-semibold tracking-tight text-slate-900">
          {title}
        </h1>
        {description ? (
          <p className="mt-0.5 truncate text-[13px] text-slate-500">
            {description}
          </p>
        ) : null}
      </div>

      {actions ? (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      ) : null}
    </header>
  );
}
