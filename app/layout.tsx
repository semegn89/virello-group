import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { LocaleProvider } from '@/components/LocaleProvider';
import { CartProvider } from '@/components/CartProvider';
import { CookieBanner } from '@/components/CookieBanner';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VIRELLO GROUP S.R.L. | Wholesale & Brokerage',
  description: 'VIRELLO GROUP S.R.L. — B2B wholesale and trade intermediation. Sustainable supply, transparent conditions.',
  openGraph: {
    title: 'VIRELLO GROUP S.R.L. | Wholesale & Brokerage',
    description: 'B2B wholesale and trade intermediation. Sustainable supply, transparent conditions.',
    type: 'website',
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} snap`} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased noise">
        <LocaleProvider>
          <CartProvider>
            <Nav />
            <main className="relative z-0">{children}</main>
            <Footer />
            <CookieBanner />
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
