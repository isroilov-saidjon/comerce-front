'use client';

import { Bell, Menu } from 'lucide-react';
import type { ReactNode } from 'react';

import { ThemeToggle } from '@/features/theme-toggle';
import { Button } from '@/shared/ui';

/**
 * Tepa panel — dizaynda 72px balandlik, chapda sahifa nomi (Sora),
 * o'ngda bildirishnoma va mavzu tugmalari.
 */
export function Topbar({
  title,
  breadcrumb,
  actions,
  onOpenSidebar,
}: {
  title: string;
  /** Nom oldidagi ota-bo'lim (dizaynda "Mahsulotlar / …" ko'rinishi). */
  breadcrumb?: ReactNode;
  actions?: ReactNode;
  onOpenSidebar: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-18 shrink-0 items-center gap-3 border-b border-border bg-surface-2/85 px-4 backdrop-blur-sm sm:px-8">
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onOpenSidebar}
        aria-label="Menyuni ochish"
        className="-ml-1 lg:hidden"
      >
        <Menu />
      </Button>

      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        {breadcrumb ? (
          <>
            <span className="hidden truncate text-sm text-muted-foreground/70 sm:inline">
              {breadcrumb}
            </span>
            <span aria-hidden className="hidden text-num-muted sm:inline">
              /
            </span>
          </>
        ) : null}
        <h1 className="truncate font-display text-lg font-bold tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        {actions}
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Bildirishnomalar"
          className="relative border-border bg-elevated text-muted-foreground"
        >
          <Bell strokeWidth={1.7} />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
