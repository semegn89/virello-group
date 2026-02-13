'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Package, Handshake, Shield, MapPin, FileCheck, Network, FileText, Truck, CheckCircle2 } from 'lucide-react';
import { SectionSlide, SlideTitle, SlideSubtitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const heroEase = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  const { t } = useLocale();

  return (
    <>
      {/* Hero — 100vh, gradient anim, motion headline */}
      <section
        id="hero"
        className="relative flex min-h-screen min-h-[100dvh] flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8 scroll-snap-start scroll-snap-always overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/3617166/pexels-photo-3617166.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-surface/80 backdrop-blur-[1px] hero-gradient-anim" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/70 via-transparent to-surface/90" aria-hidden />
        <div className="pointer-events-none absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} aria-hidden />
        <motion.div
          className="relative z-10 max-w-4xl text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: heroEase }}
        >
          <motion.h1
            className="font-display text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-5xl"
            initial={{ scale: 1.04, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: heroEase, delay: 0.1 }}
          >
            {t('home.heroTitle')}
          </motion.h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-tight text-zinc-300 drop-shadow-md sm:text-xl">
            {t('home.heroSub')}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-surface transition hover:bg-accent/90 focus-visible:ring-2 focus-visible:ring-accent"
            >
              {t('home.ctaRequest')}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/10 hover:border-white/30"
            >
              {t('home.ctaOrder')}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* What We Do — glass cards, hover scale + shadow */}
      <SectionSlide id="what-we-do">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          <SlideTitle>{t('home.whatWeDo')}</SlideTitle>
          <p className="mt-2 text-lg font-medium text-zinc-400">{t('home.whatWeDoSub')}</p>
          <p className="mt-1 max-w-2xl text-zinc-500">{t('home.whatWeDoDesc')}</p>
          <motion.div variants={staggerItem} className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { icon: Package, titleKey: 'home.card1Title', descKey: 'home.card1Desc' },
              { icon: Handshake, titleKey: 'home.card2Title', descKey: 'home.card2Desc' },
              { icon: Shield, titleKey: 'home.card3Title', descKey: 'home.card3Desc' },
            ].map(({ icon: Icon, titleKey, descKey }) => (
              <motion.div
                key={titleKey}
                variants={staggerItem}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-shadow hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
              >
                <Icon className="text-accent" size={32} />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{t(titleKey)}</h3>
                <p className="mt-2 text-sm text-zinc-400">{t(descKey)}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </SectionSlide>

      {/* Operational Framework — 4 blocks, no numbers */}
      <SectionSlide id="framework">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SlideTitle>{t('home.frameworkTitle')}</SlideTitle>
          <p className="mt-2 text-lg font-medium text-zinc-400">{t('home.frameworkSub')}</p>
          <p className="mt-1 max-w-2xl text-zinc-500">{t('home.frameworkDesc')}</p>
          <motion.div variants={staggerItem} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: FileCheck, key: 'home.framework1' },
              { icon: Network, key: 'home.framework2' },
              { icon: FileText, key: 'home.framework3' },
              { icon: Truck, key: 'home.framework4' },
            ].map(({ icon: Icon, key }) => (
              <motion.div
                key={key}
                variants={staggerItem}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-shadow hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
              >
                <Icon className="text-accent" size={28} />
                <h3 className="mt-4 font-display font-semibold text-white">{t(key)}</h3>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </SectionSlide>

      {/* Verticals */}
      <SectionSlide id="verticals">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SlideTitle>{t('home.verticals')}</SlideTitle>
          <p className="mt-2 text-lg font-medium text-zinc-400">{t('home.verticalsSub')}</p>
          <p className="mt-1 max-w-2xl text-zinc-500">{t('home.verticalsDesc')}</p>
          <motion.ul variants={staggerItem} className="mt-10 grid gap-4 sm:grid-cols-2">
            {['home.vertical1', 'home.vertical2', 'home.vertical3', 'home.vertical4'].map((key) => (
              <motion.li
                key={key}
                variants={staggerItem}
                className="rounded-xl border border-white/10 bg-white/5 py-4 pl-6 pr-4 backdrop-blur-sm"
              >
                <span className="text-zinc-300">{t(key)}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </SectionSlide>

      {/* How We Work — timeline */}
      <SectionSlide id="how-we-work">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative">
          <SlideTitle>{t('home.howWeWork')}</SlideTitle>
          <p className="mt-2 text-lg font-medium text-zinc-400">{t('home.howWeWorkSub')}</p>
          <p className="mt-1 max-w-2xl text-zinc-500">{t('home.howWeWorkDesc')}</p>
          <div className="absolute left-6 top-24 bottom-24 w-px bg-gradient-to-b from-accent/50 to-transparent hidden lg:block" aria-hidden />
          <div className="mt-12 grid gap-8 lg:grid-cols-4 lg:gap-6">
            {[
              { step: '1', titleKey: 'home.step1', descKey: 'home.step1Desc' },
              { step: '2', titleKey: 'home.step2', descKey: 'home.step2Desc' },
              { step: '3', titleKey: 'home.step3', descKey: 'home.step3Desc' },
              { step: '4', titleKey: 'home.step4', descKey: 'home.step4Desc' },
            ].map(({ step, titleKey, descKey }) => (
              <motion.div key={step} variants={staggerItem} className="relative flex gap-4 lg:flex-col">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-accent/50 bg-white/5 text-sm font-bold text-accent backdrop-blur-sm">
                  {step}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{t(titleKey)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t(descKey)}</p>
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
        <div className="mt-8 flex justify-center">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-8 py-6 backdrop-blur-xl">
            <MapPin className="mx-auto text-accent" size={40} />
            <p className="mt-2 text-center text-sm text-zinc-400">Iași, Romania · Regional operations</p>
          </div>
        </div>
      </SectionSlide>

      {/* Partner-Ready Operations — trust micro-signals */}
      <SectionSlide id="partners">
        <SlideTitle>{t('home.partners')}</SlideTitle>
        <p className="mt-2 max-w-2xl text-zinc-500">{t('home.partnersDesc')}</p>
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-8"
        >
          {['home.trustB2B', 'home.trustContract', 'home.trustEU', 'home.trustDocs'].map((key) => (
            <motion.li key={key} variants={staggerItem} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm">
              <CheckCircle2 className="text-accent" size={20} />
              <span className="text-zinc-300">{t(key)}</span>
            </motion.li>
          ))}
        </motion.ul>
      </SectionSlide>

      {/* Final CTA */}
      <SectionSlide id="cta">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white">{t('home.finalCta')}</h2>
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
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-xl hover:bg-white/10"
            >
              {t('home.ctaOrder')}
            </Link>
          </div>
        </div>
      </SectionSlide>
    </>
  );
}
