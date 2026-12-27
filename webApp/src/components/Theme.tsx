import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

interface Theme {
  isDark: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<Theme | null>(null);

/** The same key as in public/theme.js. */
const KEY = 'theme';
const DARK = '(prefers-color-scheme: dark)';

/** Follows the device, until the visitor chooses the other theme with the button. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // public/theme.js has already read what is stored.
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  useEffect(() => {
    const media = matchMedia(DARK);
    const follow = () => {
      if (!isStored()) setIsDark(media.matches);
    };
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    // The bar of a phone browser gets the color of the top of the page.
    const top = getComputedStyle(document.documentElement).getPropertyValue('--hero').trim();
    if (top) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', top);
  }, [isDark]);

  const theme = useMemo(
    () => ({
      isDark,
      toggle: () => {
        store(!isDark);
        setIsDark(!isDark);
      },
    }),
    [isDark]
  );

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme needs a ThemeProvider');
  return theme;
}

function isStored(): boolean {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}

/** Someone who goes back to the theme of their device follows it again. */
function store(isDark: boolean) {
  try {
    if (isDark === matchMedia(DARK).matches) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, isDark ? 'dark' : 'light');
  } catch {
    // The browser blocks storage. The choice still holds until the page is closed.
  }
}
