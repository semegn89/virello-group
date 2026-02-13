'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionSlide, SlideTitle, SlideSubtitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ActivitiesPage() {
  const { t } = useLocale();

  return (
    <>
      {/* Activities hero - Pexels 1707823 */}
      <section
        id="hero"
        className="relative flex min-h-screen min-h-[100dvh] flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8 scroll-snap-start scroll-snap-always"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/1707823/pexels-photo-1707823.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-surface/85 backdrop-blur-[1px]" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-transparent to-surface/80" aria-hidden />
        <div className="relative z-10 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl drop-shadow-lg">
            {t('activities.heroTitle')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl drop-shadow-md">
            {t('activities.heroSub')}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-surface hover:bg-accent/90">
              {t('activities.ctaTerms')}
              <ArrowRight size={16} />
            </Link>
            <Link href="/order" className="rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm text-white backdrop-blur hover:bg-white/20">
              {t('activities.ctaOrder')}
            </Link>
          </div>
        </div>
      </section>

      <SectionSlide id="operating-model">
        <SlideTitle>{t('activities.operatingModel')}</SlideTitle>
        <SlideSubtitle>{t('activities.businessScope')}</SlideSubtitle>
        <motion.ul variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-8 space-y-2">
          {['activities.caen4690', 'activities.caen4619', 'activities.caen4639', 'activities.caen4673'].map((key) => (
            <motion.li key={key} variants={item} className="rounded-lg border border-border bg-surfaceElevated/60 py-3 pl-4 text-zinc-300">
              {t(key)}
            </motion.li>
          ))}
        </motion.ul>
        <p className="mt-6 font-medium text-white">{t('activities.coreFocus')}</p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-zinc-400">
          <li>{t('activities.focus1')}</li>
          <li>{t('activities.focus2')}</li>
          <li>{t('activities.focus3')}</li>
          <li>{t('activities.focus4')}</li>
        </ul>
      </SectionSlide>

      <SectionSlide id="4690">
        <SlideTitle>{t('activities.section4690')}</SlideTitle>
        <p className="mt-4 text-zinc-400">{t('activities.section4690Desc')}</p>
        <p className="mt-4 text-sm text-zinc-400">{t('activities.section4690Func')}</p>
        <p className="mt-4 text-sm text-zinc-300">{t('activities.section4690Clients')}</p>
      </SectionSlide>

      <SectionSlide id="4619">
        <SlideTitle>{t('activities.section4619')}</SlideTitle>
        <p className="mt-4 text-zinc-400">{t('activities.section4619Desc')}</p>
        <p className="mt-4 text-sm text-zinc-400">{t('activities.section4619Model')}</p>
      </SectionSlide>

      <SectionSlide id="4639">
        <SlideTitle>{t('activities.section4639')}</SlideTitle>
        <p className="mt-4 text-zinc-400">{t('activities.section4639Desc')}</p>
        <p className="mt-4 text-sm text-zinc-400">{t('activities.section4639Note')}</p>
      </SectionSlide>

      <SectionSlide id="4673">
        <SlideTitle>{t('activities.section4673')}</SlideTitle>
        <p className="mt-4 text-zinc-400">{t('activities.section4673Desc')}</p>
        <p className="mt-4 text-sm text-zinc-400">{t('activities.section4673Cap')}</p>
      </SectionSlide>

      <SectionSlide id="compliance">
        <SlideTitle>{t('activities.riskCompliance')}</SlideTitle>
        <p className="mt-6 max-w-2xl text-zinc-400">{t('activities.riskDesc')}</p>
        <div className="mt-8">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-surface">
            {t('activities.ctaProposal')}
            <ArrowRight size={16} />
          </Link>
        </div>
      </SectionSlide>
    </>
  );
}
