'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { translations, type Locale } from '@/lib/i18n';

type Dict = (typeof translations)['en'];
const getNested = (obj: Record<string, unknown>, path: string): unknown => {
  return path.split('.').reduce((acc: unknown, key) => (acc as Record<string, unknown>)?.[key], obj);
};

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
} | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = document.cookie.match(/NEXT_LOCALE=(\w+)/)?.[1];
    if (stored === 'en' || stored === 'ro') setLocaleState(stored);
    setMounted(true);
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    document.cookie = `NEXT_LOCALE=${l};path=/;max-age=${60 * 60 * 24 * 365}`;
  }, []);

  const t = useCallback(
    (key: string): string => {
      if (!mounted) return key;
      const dict = translations[locale] as Dict;
      const value = getNested(dict as unknown as Record<string, unknown>, key);
      return (value as string) ?? key;
    },
    [locale, mounted]
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
