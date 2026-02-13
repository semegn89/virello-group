'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SectionSlide, SlideTitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';
import { cookiesContent } from '@/content/cookies';
import { loadConsent, saveConsent, defaultConsent, type ConsentState } from '@/lib/cookies';

export default function CookiesPage() {
  const { locale, t } = useLocale();
  const content = cookiesContent[locale] ?? cookiesContent.en;
  const [prefs, setPrefs] = useState<ConsentState>(defaultConsent);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const c = loadConsent();
    if (c) setPrefs(c);
  }, []);

  const handleSave = () => {
    saveConsent(prefs);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <SectionSlide id="cookies-hero">
        <SlideTitle>Cookies Policy</SlideTitle>
        <p className="mt-2 text-sm text-zinc-500">{content.lastUpdated}</p>
      </SectionSlide>

      {content.sections.map((section, i) => (
        <SectionSlide key={i} id={`cookies-${i}`} gradient={false}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="font-display text-xl font-semibold text-white">{section.title}</h2>
            <div className="mt-4 whitespace-pre-line text-zinc-400">{section.body}</div>
          </motion.div>
        </SectionSlide>
      ))}

      <SectionSlide id="cookies-manage">
        <div className="max-w-xl rounded-2xl border border-border bg-surfaceElevated/80 p-6">
          <h2 className="font-display text-lg font-semibold text-white">{t('cookies.managePreferences')}</h2>
          <div className="mt-4 space-y-4">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={prefs.necessary} disabled className="mt-1 rounded" />
              <div>
                <span className="text-sm font-medium text-white">{t('cookies.necessary')}</span>
                <p className="text-xs text-muted">{t('cookies.necessaryDesc')}</p>
              </div>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={prefs.analytics}
                onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                className="mt-1 rounded"
              />
              <div>
                <span className="text-sm font-medium text-white">{t('cookies.analytics')}</span>
                <p className="text-xs text-muted">{t('cookies.analyticsDesc')}</p>
              </div>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={prefs.marketing}
                onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
                className="mt-1 rounded"
              />
              <div>
                <span className="text-sm font-medium text-white">{t('cookies.marketing')}</span>
                <p className="text-xs text-muted">{t('cookies.marketingDesc')}</p>
              </div>
            </label>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="mt-6 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-surface hover:bg-accent/90"
          >
            {saved ? 'Saved' : t('cookies.save')}
          </button>
        </div>
      </SectionSlide>
    </>
  );
}
