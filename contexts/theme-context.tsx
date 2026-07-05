import { createContext, useContext, useState, useMemo, ReactNode } from 'react';

import { Colors } from '@/constants/theme';

type ThemeScheme = 'dark' | 'light';

type ThemeContextType = {
  scheme: ThemeScheme;
  colors: typeof Colors.codepulse;
  toggle: () => void;
  setScheme: (s: ThemeScheme) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [scheme, setScheme] = useState<ThemeScheme>('dark');

  const value = useMemo(
    () => ({
      scheme,
      colors: scheme === 'dark' ? Colors.codepulse : Colors.codepulseLight,
      toggle: () => setScheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
      setScheme,
    }),
    [scheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
