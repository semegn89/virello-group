'use client';

interface SectionSlideProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  gradient?: boolean;
}

export function SectionSlide({ children, className = '', id, gradient = true }: SectionSlideProps) {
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
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {children}
      </div>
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
    <h2 className={`font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl ${className}`}>
      {children}
    </h2>
  );
}

export function SlideSubtitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mt-4 max-w-2xl text-lg text-zinc-400 ${className}`}>
      {children}
    </p>
  );
}
