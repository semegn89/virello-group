'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { leadSchema, type LeadInput } from '@/lib/validation';
import { SectionSlide, SlideTitle, SlideSubtitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';

const address = 'Iași, Str. Fântânilor, Nr. 43, Bl. B14, Ap. B39, Județ Iași';
const email = 'robertnicolae066@gmail.com';
const phone = '+40748394758';

export default function ContactPage() {
  const { t } = useLocale();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
  });

  async function onSubmit(data: LeadInput) {
    setError(null);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        setError(json.error || 'Failed to send');
        return;
      }
      setSuccess(true);
      reset();
    } catch {
      setError(t('common.error'));
    }
  }

  return (
    <>
      {/* Contact hero - Pexels 8715128 */}
      <section
        id="contact-hero"
        className="relative flex min-h-screen min-h-[100dvh] flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8 scroll-snap-start scroll-snap-always"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/8715128/pexels-photo-8715128.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-surface/85 backdrop-blur-[1px]" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-transparent to-surface/80" aria-hidden />
        <div className="relative z-10 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl drop-shadow-lg">
            {t('contact.title')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl drop-shadow-md">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      <SectionSlide id="contact-content">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold text-white">{t('contact.address')}</h3>
            <p className="mt-2 flex items-start gap-2 text-zinc-400">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
              {address}
            </p>
            <p className="mt-4 flex items-center gap-2 text-zinc-400">
              <Mail size={18} className="shrink-0 text-accent" />
              <a href={`mailto:${email}`} className="hover:text-accent">{email}</a>
            </p>
            <p className="mt-2 flex items-center gap-2 text-zinc-400">
              <Phone size={18} className="shrink-0 text-accent" />
              <a href={`tel:${phone}`} className="hover:text-accent">{phone}</a>
            </p>
            <p className="mt-6 flex items-center gap-2 text-zinc-400">
              <Clock size={18} className="shrink-0 text-accent" />
              <span>{t('contact.hours')}: {t('contact.hoursValue')}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surfaceElevated/60 p-6">
            <h3 className="font-display text-lg font-semibold text-white">Contact form</h3>
            {success ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-accent"
              >
                {t('contact.successMessage')}
              </motion.p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm text-zinc-400">{t('contact.formName')} *</label>
                  <input {...register('name')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm text-zinc-400">{t('contact.formEmail')} *</label>
                  <input type="email" {...register('email')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-sm text-zinc-400">{t('contact.formPhone')}</label>
                  <input {...register('phone')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-zinc-400">{t('contact.formCompany')}</label>
                  <input {...register('company')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-zinc-400">{t('contact.formMessage')}</label>
                  <textarea {...register('message')} rows={4} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-accent py-3 text-sm font-medium text-surface hover:bg-accent/90 disabled:opacity-50"
                >
                  {isSubmitting ? t('common.loading') : t('contact.send')}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-surfaceElevated/40 p-4">
          <p className="text-center text-sm text-zinc-500">
            Map: Iași, Str. Fântânilor, Nr. 43. For interactive map, integrate OpenStreetMap or Google Maps with your API key.
          </p>
          <iframe
            title="Location map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=27.5800%2C47.1580%2C27.5900%2C47.1680&layer=mapnik&marker=47.163%2C27.585"
            className="mt-4 h-64 w-full rounded-lg border-0"
          />
        </div>
      </SectionSlide>
    </>
  );
}
