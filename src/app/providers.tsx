'use client';

import { useLayoutEffect, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import AuthProvider from '@/providers/AuthProvider';
import { useThemeStore } from '@/stores';
import { applyTheme } from '@/utils/theme.utils';

function ThemeInitializer({ children }: { children: ReactNode }) {
  const { theme } = useThemeStore();

  // theme is persisted client-side only (skipHydration); rehydrating here
  // rather than during store init keeps the first client render matching
  // the server-rendered "light" default, avoiding a hydration mismatch.
  useLayoutEffect(() => {
    useThemeStore.persist.rehydrate();
  }, []);

  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return children;
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeInitializer>{children}</ThemeInitializer>
      </AuthProvider>
    </QueryClientProvider>
  );
}
