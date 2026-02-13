'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Package, Handshake, Shield, MapPin, Users, FileCheck, Network, Scale, ShieldCheck } from 'lucide-react';
import { SectionSlide, SlideTitle, SlideSubtitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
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
        <div className="relative z-10 text-center">
          <h1 className="font-display text-hero font-bold tracking-tight text-white drop-shadow-lg">
            {t('home.heroTitle')}
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-300 drop-shadow-md sm:text-xl md:text-2xl">
            {t('home.heroSub')}
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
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
        </div>
      </section>

      {/* What we do */}
      <SectionSlide id="what-we-do">
        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <SlideTitle>{t('home.whatWeDo')}</SlideTitle>
          <motion.div variants={item} className="mt-12 grid gap-6 sm:grid-cols-3">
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
        </motion.div>
      </SectionSlide>

      {/* Authority / Operational Model */}
      <SectionSlide id="authority">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {t('home.authorityTitle')}
          </h2>
          <p className="mt-4 text-lg text-zinc-400">{t('home.authoritySub')}</p>
        </motion.div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            { icon: FileCheck, titleKey: 'home.operationalModel', descKey: 'home.operationalModelDesc' },
            { icon: Network, titleKey: 'home.supplyNetwork', descKey: 'home.supplyNetworkDesc' },
            { icon: Scale, titleKey: 'home.contractBased', descKey: 'home.contractBasedDesc' },
            { icon: ShieldCheck, titleKey: 'home.compliance', descKey: 'home.complianceDesc' },
          ].map(({ icon: Icon, titleKey, descKey }) => (
            <motion.div
              key={titleKey}
              variants={item}
              className="rounded-2xl border border-border bg-surfaceElevated/70 p-6 backdrop-blur transition hover:border-accent/40"
            >
              <Icon className="text-accent" size={28} />
              <h3 className="mt-4 font-display font-semibold text-white">{t(titleKey)}</h3>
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

      {/* How we work — process timeline */}
      <SectionSlide id="how-we-work">
        <SlideTitle>{t('home.howWeWork')}</SlideTitle>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-16 relative"
        >
          <div className="absolute left-6 top-12 bottom-12 w-px bg-gradient-to-b from-accent/60 via-accent/30 to-transparent hidden lg:block" aria-hidden />
          <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {[
              { step: '1', titleKey: 'home.step1', descKey: 'home.step1Desc' },
              { step: '2', titleKey: 'home.step2', descKey: 'home.step2Desc' },
              { step: '3', titleKey: 'home.step3', descKey: 'home.step3Desc' },
              { step: '4', titleKey: 'home.step4', descKey: 'home.step4Desc' },
            ].map(({ step, titleKey, descKey }) => (
              <motion.div key={step} variants={item} className="relative flex gap-4 lg:flex-col">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-accent/60 bg-surfaceElevated text-sm font-bold text-accent shadow-lg shadow-accent/10">
                  {step}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{t(titleKey)}</h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{t(descKey)}</p>
                </div>
              </motion.div>
            ))}
          </div>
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
