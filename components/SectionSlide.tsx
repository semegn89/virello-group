'use client';

import { motion } from 'framer-motion';

const slideVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface SectionSlideProps {
  children: React.ReactNode;
  className?: string;
  /** Section id for scroll progress / anchor */
  id?: string;
  /** Stagger index for child animations */
  stagger?: number;
  /** Optional background gradient */
  gradient?: boolean;
}

export function SectionSlide({ children, className = '', id, stagger = 0, gradient = true }: SectionSlideProps) {
  return (
    <section
      id={id}
      className={`relative flex min-h-screen min-h-[100dvh] flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8 scroll-snap-start scroll-snap-always ${className}`}
    >
      {gradient && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-mesh opacity-80"
          aria-hidden
        />
      )}
      <motion.div
        className="relative z-10 mx-auto w-full max-w-5xl"
        custom={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={slideVariants}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SlideTitle({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.h2
      className={`font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.h2>
  );
}

export function SlideSubtitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.p
      className={`mt-4 max-w-2xl text-lg text-zinc-400 ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1, duration: 0.5 }}
    >
      {children}
    </motion.p>
  );
}
