import type { Metadata, Viewport } from 'next';
import { Anek_Latin, Rozha_One } from 'next/font/google';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import '@/modules/landing/landing.css';
import { Presses } from '@/common/components/presses';
import { BEFORE_THE_CODE } from '@/common/helpers/early-press';
import { Foot } from '@/modules/landing/components/foot';
import { PersonDrawing } from '@/modules/landing/components/person';
import { Top } from '@/modules/landing/components/top';

export const metadata: Metadata = {
  title: { default: 'Kataar', template: '%s | Kataar' },
  openGraph: { siteName: 'Kataar', type: 'website' },
};
export const viewport: Viewport = { themeColor: '#0a090b', colorScheme: 'dark', viewportFit: 'cover' };

const display = Rozha_One({ weight: '400', subsets: ['latin', 'latin-ext', 'devanagari'], variable: '--font-rozha' });
const text = Anek_Latin({ axes: ['wdth'], subsets: ['latin', 'latin-ext'], variable: '--font-anek' });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: BEFORE_THE_CODE }} />
        <Presses />
        <PersonDrawing />
        <Top />
        {children}
        <Foot />
      </body>
    </html>
  );
}
