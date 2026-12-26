import type { Metadata, Viewport } from 'next';
import { Anek_Latin, Rozha_One } from 'next/font/google';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import '@/common/styles/inks.css';
import '@/common/styles/page.css';
import '@/common/styles/grounds.css';
import '@/common/styles/scene.css';
import { PersonSymbol } from '@/common/components/person';
import { PressSounds } from '@/common/components/press-sounds';
import { SiteFooter } from '@/common/components/site-footer';
import { SiteHeader } from '@/common/components/site-header';
import { INK } from '@/common/constants/ink';
import { EARLY_PRESS_SCRIPT } from '@/common/helpers/early-press';

export const metadata: Metadata = {
  title: { default: 'Kataar', template: '%s | Kataar' },
  openGraph: { siteName: 'Kataar', type: 'website' },
};
export const viewport: Viewport = {
  themeColor: INK.BLACK,
  colorScheme: 'dark',
  viewportFit: 'cover',
};

const display = Rozha_One({
  weight: '400',
  subsets: ['latin', 'latin-ext', 'devanagari'],
  variable: '--font-rozha',
});
const text = Anek_Latin({
  axes: ['wdth'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-anek',
});

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en-IN" className={`${display.variable} ${text.variable}`}>
    <body className="bg-canvas font-sans text-ink antialiased">
      <script dangerouslySetInnerHTML={{ __html: EARLY_PRESS_SCRIPT }} />
      <PressSounds />
      <PersonSymbol />
      <SiteHeader />
      {children}
      <SiteFooter />
    </body>
  </html>
);
export default RootLayout;
