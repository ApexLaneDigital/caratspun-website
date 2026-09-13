'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'ivory' | 'noir' | 'editorial' | 'dark-champagne';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'ivory',
  setTheme: () => void 0,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('ivory');

  useEffect(() => {
    const stored = localStorage.getItem('gc-theme') as Theme | null;
    if (stored) setThemeState(stored);
  }, []);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem('gc-theme', t);
    document.documentElement.setAttribute('data-theme', t);
    if (t === 'noir' || t === 'dark-champagne') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'noir' || theme === 'dark-champagne') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
