'use client';

import type { ReactNode } from 'react';

import { SessionProvider } from './SessionProvider';
import { StoreProvider } from './StoreProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <SessionProvider>{children}</SessionProvider>
    </StoreProvider>
  );
}
