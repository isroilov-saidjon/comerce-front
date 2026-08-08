'use client';

import type { ReactNode } from 'react';

import { Toaster, TooltipProvider } from '@/shared/ui';
import { SessionProvider } from './SessionProvider';
import { StoreProvider } from './StoreProvider';
import { ThemeProvider } from './ThemeProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <StoreProvider>
        <SessionProvider>
          <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
          <Toaster position="top-right" />
        </SessionProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
