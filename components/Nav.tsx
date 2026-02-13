'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocale } from '@/components/LocaleProvider';
import { localeNames, type Locale } from '@/lib/i18n';

const navLinks = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/activities', labelKey: 'nav.activities' },
  { href: '/catalog', labelKey: 'nav.catalog' },
  { href: '/order', labelKey: 'nav.order' },
  { href: '/contact', labelKey: 'nav.contact' },
] as const;

export function Nav() {
  const pathname = usePathname();
  const { t, locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(total > 0 ? (y / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const headerSolid = pathname !== '/' || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        headerSolid
          ? 'border-b border-white/10 bg-surface/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight text-white">
          VIRELLO GROUP
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ href, labelKey }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm transition-colors hover:text-accent ${pathname === href ? 'text-accent' : 'text-zinc-300'}`}
            >
              {t(labelKey)}
            </Link>
          ))}
          <div className="flex gap-1">
            {(['en', 'ro'] as Locale[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors ${locale === l ? 'bg-accent/20 text-accent' : 'text-zinc-400 hover:text-white'}`}
                aria-label={`Language: ${l}`}
              >
                {localeNames[l]}
              </button>
            ))}
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex gap-1">
            {(['en', 'ro'] as Locale[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                className={`rounded px-2 py-1 text-xs ${locale === l ? 'bg-accent/20 text-accent' : 'text-zinc-400'}`}
              >
                {localeNames[l]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="p-2 text-zinc-400 hover:text-white"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border bg-surfaceElevated md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map(({ href, labelKey }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm ${pathname === href ? 'bg-accent/10 text-accent' : 'text-zinc-300'}`}
                >
                  {t(labelKey)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-border" aria-hidden>
        <motion.div
          className="h-full bg-accent"
          style={{ width: `${scrollProgress}%` }}
          transition={{ type: 'tween', duration: 0.15 }}
        />
      </div>
    </header>
  );
}
