'use client';

import { X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import { Sidebar } from '@/widgets/sidebar';
import { useCurrentPageTitle, useSidebarCollapsed } from '../model/use-sidebar';
import { Topbar } from './Topbar';

/**
 * Login qilgan foydalanuvchi uchun umumiy karkas: yon panel + tepa panel.
 *
 * Mobil ko'rinishda yon panel drawer sifatida ochiladi; desktopda esa
 * yig'iladi (holat localStorage'da eslab qolinadi).
 */
export function AppShell({ children }: { children: ReactNode }) {
  const { collapsed, toggle } = useSidebarCollapsed();
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = useCurrentPageTitle();

  // Drawer havolani bosganda yopiladi — `Sidebar`ga berilgan `onNavigate`
  // orqali (pathname'ni effekt bilan kuzatish shart emas).
  useEffect(() => {
    if (!mobileOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMobileOpen(false);
    }

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-dvh bg-slate-50">
      {/* Desktop */}
      <div className="sticky top-0 hidden h-dvh shrink-0 lg:block">
        <Sidebar collapsed={collapsed} onToggleCollapsed={toggle} />
      </div>

      {/* Mobil drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => {
            setMobileOpen(false);
          }}
          className={cn(
            'absolute inset-0 bg-slate-900/40 transition-opacity duration-200',
            mobileOpen ? 'opacity-100' : 'opacity-0',
          )}
        />
        <div
          className={cn(
            'absolute inset-y-0 left-0 w-64 shadow-xl transition-transform duration-200',
            mobileOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <Sidebar
            onNavigate={() => {
              setMobileOpen(false);
            }}
          />
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
            }}
            aria-label="Menyuni yopish"
            className="absolute top-4 -right-11 rounded-lg bg-white/90 p-2 text-slate-600 shadow-sm"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={title}
          onOpenSidebar={() => {
            setMobileOpen(true);
          }}
        />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
