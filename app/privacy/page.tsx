'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SectionSlide, SlideTitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';
import { privacyContent } from '@/content/privacy';

export default function PrivacyPage() {
  const { locale } = useLocale();
  const content = privacyContent[locale] ?? privacyContent.en;

  return (
    <>
      <SectionSlide id="privacy-hero">
        <SlideTitle>Privacy Policy</SlideTitle>
        <p className="mt-2 text-sm text-zinc-500">{content.lastUpdated}</p>
        <Link href="/cookies" className="mt-4 inline-block text-accent hover:underline">
          Cookies Policy
        </Link>
      </SectionSlide>

      {content.sections.map((section, i) => (
        <SectionSlide key={i} id={`privacy-${i}`} gradient={false}>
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
    </>
  );
}
