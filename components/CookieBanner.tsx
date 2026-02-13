'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from '@/components/LocaleProvider';
import { loadConsent, saveConsent, defaultConsent, type ConsentState } from '@/lib/cookies';

export function CookieBanner() {
  const { t } = useLocale();
  const [visible, setVisible] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [prefs, setPrefs] = useState<ConsentState>(defaultConsent);

  useEffect(() => {
    const consent = loadConsent();
    if (consent) {
      setPrefs(consent);
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, []);

  const acceptAll = () => {
    const state: ConsentState = { necessary: true, analytics: true, marketing: true };
    saveConsent(state);
    setPrefs(state);
    setVisible(false);
    setManageOpen(false);
  };

  const rejectNonEssential = () => {
    const state: ConsentState = { necessary: true, analytics: false, marketing: false };
    saveConsent(state);
    setPrefs(state);
    setVisible(false);
    setManageOpen(false);
  };

  const savePreferences = () => {
    saveConsent(prefs);
    setVisible(false);
    setManageOpen(false);
  };

  if (!visible && !manageOpen) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'tween', duration: 0.35 }}
          className="fixed bottom-0 left-0 right-0 z-[100] border-t border-border bg-surfaceElevated/95 p-4 shadow-2xl backdrop-blur-xl sm:p-6"
        >
          <div className="mx-auto max-w-3xl">
            <h3 className="font-display text-sm font-semibold text-white">{t('cookies.bannerTitle')}</h3>
            <p className="mt-1 text-sm text-zinc-400">{t('cookies.bannerText')}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-surface hover:bg-accent/90"
              >
                {t('cookies.acceptAll')}
              </button>
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-lg border border-border px-4 py-2 text-sm text-zinc-300 hover:bg-white/5"
              >
                {t('cookies.rejectNonEssential')}
              </button>
              <button
                type="button"
                onClick={() => setManageOpen(true)}
                className="rounded-lg border border-border px-4 py-2 text-sm text-zinc-300 hover:bg-white/5"
              >
                {t('cookies.managePreferences')}
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {manageOpen && !visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[101] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setManageOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-border bg-surfaceElevated p-6 shadow-xl"
          >
            <h3 className="font-display text-lg font-semibold text-white">{t('cookies.managePreferences')}</h3>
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
            <div className="mt-6 flex justify-end gap-2">
              <Link
                href="/cookies"
                className="rounded-lg border border-border px-4 py-2 text-sm text-zinc-300 hover:bg-white/5"
              >
                {t('footer.cookies')}
              </Link>
              <button
                type="button"
                onClick={savePreferences}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-surface"
              >
                {t('cookies.save')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
