'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLocale } from '@/components/LocaleProvider';

const address = 'Iași, Str. Fântânilor, Nr. 43, Bl. B14, Ap. B39, Județ Iași';
const email = 'robertnicolae066@gmail.com';
const phone = '+40748394758';

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="relative border-t border-white/10 bg-surfaceElevated/95 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-sm font-semibold text-white">{t('footer.company')}</p>
            <p className="mt-1 text-xs text-zinc-500">{t('footer.cui')}</p>
            <p className="text-xs text-zinc-500">{t('footer.onrc')}</p>
            <p className="mt-2 text-xs text-zinc-500">{t('footer.activities')}</p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm text-zinc-300">
              <MapPin size={16} className="shrink-0 text-accent" />
              {address}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-zinc-300">
              <Mail size={16} className="shrink-0 text-accent" />
              <a href={`mailto:${email}`} className="transition hover:text-accent hover:underline underline-offset-2">{email}</a>
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-zinc-300">
              <Phone size={16} className="shrink-0 text-accent" />
              <a href={`tel:${phone}`} className="transition hover:text-accent hover:underline underline-offset-2">{phone}</a>
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-6 text-sm">
              <Link href="/privacy" className="text-zinc-400 transition hover:text-accent hover:underline underline-offset-2">
                {t('footer.privacy')}
              </Link>
              <Link href="/cookies" className="text-zinc-400 transition hover:text-accent hover:underline underline-offset-2">
                {t('footer.cookies')}
              </Link>
              <Link href="/cookies" className="text-zinc-400 transition hover:text-accent hover:underline underline-offset-2">
                {t('footer.cookieSettings')}
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-white/10 pt-8 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} VIRELLO GROUP S.R.L. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
