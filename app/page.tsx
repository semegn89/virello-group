'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Package, Handshake, Shield, MapPin, Users } from 'lucide-react';
import { SectionSlide, SlideTitle, SlideSubtitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function HomePage() {
  const { t } = useLocale();

  return (
    <>
      {/* Hero */}
      <section
        id="hero"
        className="relative flex min-h-screen min-h-[100dvh] flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8 scroll-snap-start scroll-snap-always"
      >
        {/* Background image - Pexels 3617166 */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/3617166/pexels-photo-3617166.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-surface/85 backdrop-blur-[1px]" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-transparent to-surface/80" aria-hidden />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center"
        >
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-lg">
            {t('home.heroTitle')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl drop-shadow-md">
            {t('home.heroSub')}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-surface transition hover:bg-accent/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {t('home.ctaRequest')}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
            >
              {t('home.ctaOrder')}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* What we do */}
      <SectionSlide id="what-we-do">
        <SlideTitle>{t('home.whatWeDo')}</SlideTitle>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 grid gap-6 sm:grid-cols-3"
        >
          {[
            { icon: Package, titleKey: 'home.card1Title', descKey: 'home.card1Desc' },
            { icon: Handshake, titleKey: 'home.card2Title', descKey: 'home.card2Desc' },
            { icon: Shield, titleKey: 'home.card3Title', descKey: 'home.card3Desc' },
          ].map(({ icon: Icon, titleKey, descKey }) => (
            <motion.div
              key={titleKey}
              variants={item}
              className="rounded-2xl border border-border bg-surfaceElevated/80 p-6 backdrop-blur transition hover:border-accent/30"
            >
              <Icon className="text-accent" size={32} />
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{t(titleKey)}</h3>
              <p className="mt-2 text-sm text-zinc-400">{t(descKey)}</p>
            </motion.div>
          ))}
        </motion.div>
      </SectionSlide>

      {/* Verticals */}
      <SectionSlide id="verticals">
        <SlideTitle>{t('home.verticals')}</SlideTitle>
        <SlideSubtitle>
          CAEN 4690, 4619, 4639, 4673 — wholesale and intermediation across key segments.
        </SlideSubtitle>
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 grid gap-4 sm:grid-cols-2"
        >
          {['home.vertical1', 'home.vertical2', 'home.vertical3', 'home.vertical4'].map((key) => (
            <motion.li
              key={key}
              variants={item}
              className="rounded-xl border border-border bg-surfaceElevated/60 py-4 pl-6 pr-4"
            >
              <span className="text-zinc-300">{t(key)}</span>
            </motion.li>
          ))}
        </motion.ul>
      </SectionSlide>

      {/* How we work */}
      <SectionSlide id="how-we-work">
        <SlideTitle>{t('home.howWeWork')}</SlideTitle>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            { step: '1', titleKey: 'home.step1', descKey: 'home.step1Desc' },
            { step: '2', titleKey: 'home.step2', descKey: 'home.step2Desc' },
            { step: '3', titleKey: 'home.step3', descKey: 'home.step3Desc' },
            { step: '4', titleKey: 'home.step4', descKey: 'home.step4Desc' },
          ].map(({ step, titleKey, descKey }) => (
            <motion.div key={step} variants={item} className="relative">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/50 bg-accent/10 text-sm font-semibold text-accent">
                {step}
              </span>
              <h3 className="mt-4 font-display font-semibold text-white">{t(titleKey)}</h3>
              <p className="mt-2 text-sm text-zinc-400">{t(descKey)}</p>
            </motion.div>
          ))}
        </motion.div>
      </SectionSlide>

      {/* Geography */}
      <SectionSlide id="geography">
        <SlideTitle>{t('home.geography')}</SlideTitle>
        <SlideSubtitle>{t('home.geographyDesc')}</SlideSubtitle>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center"
        >
          <div className="rounded-2xl border border-border bg-surfaceElevated/60 px-8 py-6">
            <MapPin className="mx-auto text-accent" size={40} />
            <p className="mt-2 text-center text-sm text-zinc-400">Iași, Romania · Regional operations</p>
          </div>
        </motion.div>
      </SectionSlide>

      {/* Partners */}
      <SectionSlide id="partners">
        <SlideTitle>{t('home.partners')}</SlideTitle>
        <SlideSubtitle>{t('home.partnersDesc')}</SlideSubtitle>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-surfaceElevated/60 px-8 py-6">
            <Users className="text-accent" size={36} />
            <p className="text-zinc-400">Distributors · Wholesalers · Retail chains</p>
          </div>
        </motion.div>
      </SectionSlide>

      {/* Final CTA */}
      <SectionSlide id="cta">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{t('home.finalCta')}</h2>
          <p className="mt-4 text-zinc-400">{t('home.finalCtaDesc')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-xl bg-accent px-6 py-3 text-sm font-medium text-surface hover:bg-accent/90"
            >
              {t('home.ctaRequest')}
            </Link>
            <Link
              href="/order"
              className="rounded-xl border border-border px-6 py-3 text-sm font-medium text-white hover:bg-white/5"
            >
              {t('home.ctaOrder')}
            </Link>
          </div>
        </motion.div>
      </SectionSlide>
    </>
  );
}
