'use client';

import { useState, type ReactNode } from 'react';

import { Sheet, SheetContent, SheetTitle } from '@/shared/ui';
import { Sidebar } from '@/widgets/sidebar';
import { useCurrentPageTitle, useSidebarCollapsed } from '../model/use-sidebar';
import { Topbar } from './Topbar';

/**
 * Login qilgan foydalanuvchi uchun umumiy karkas: yon panel + tepa panel.
 *
 * Fon — dizayndagi `surface2` (yon panel bilan bir xil yuza, ular faqat
 * chegara bilan ajraladi). Mobil ko'rinishda yon panel `Sheet` sifatida
 * ochiladi; desktopda yig'iladi (holat localStorage'da eslab qolinadi).
 */
export function AppShell({ children }: { children: ReactNode }) {
  const { collapsed, toggle } = useSidebarCollapsed();
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = useCurrentPageTitle();

  return (
    <div className="flex min-h-dvh bg-surface-2">
      {/* Desktop */}
      <div className="sticky top-0 hidden h-dvh shrink-0 lg:block">
        <Sidebar collapsed={collapsed} onToggleCollapsed={toggle} />
      </div>

      {/* Mobil drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-60 gap-0 border-sidebar-border bg-sidebar p-0 sm:max-w-60 lg:hidden"
        >
          <SheetTitle className="sr-only">Navigatsiya</SheetTitle>
          <Sidebar
            onNavigate={() => {
              setMobileOpen(false);
            }}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={title}
          onOpenSidebar={() => {
            setMobileOpen(true);
          }}
        />
        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
