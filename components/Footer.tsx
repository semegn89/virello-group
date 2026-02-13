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
    <footer className="border-t border-border bg-surfaceElevated">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-sm font-semibold text-white">{t('footer.company')}</p>
            <p className="mt-1 text-xs text-muted">{t('footer.cui')}</p>
            <p className="text-xs text-muted">{t('footer.onrc')}</p>
            <p className="mt-2 text-xs text-muted">{t('footer.activities')}</p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm text-zinc-300">
              <MapPin size={16} className="shrink-0 text-accent" />
              {address}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-zinc-300">
              <Mail size={16} className="shrink-0 text-accent" />
              <a href={`mailto:${email}`} className="hover:text-accent">{email}</a>
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-zinc-300">
              <Phone size={16} className="shrink-0 text-accent" />
              <a href={`tel:${phone}`} className="hover:text-accent">{phone}</a>
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-6 text-sm">
              <Link href="/privacy" className="text-zinc-400 hover:text-accent">
                {t('footer.privacy')}
              </Link>
              <Link href="/cookies" className="text-zinc-400 hover:text-accent">
                {t('footer.cookies')}
              </Link>
              <Link href="/cookies" className="text-zinc-400 hover:text-accent">
                {t('footer.cookieSettings')}
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-border pt-8 text-center text-xs text-muted">
          © {new Date().getFullYear()} VIRELLO GROUP S.R.L. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
