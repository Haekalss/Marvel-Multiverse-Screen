import type { Metadata } from 'next';
import { Bebas_Neue, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { AdaptiveShell } from '@/components/layout/AdaptiveShell';
import { LanguageProvider } from '@/context/LanguageContext';
import { WatchProgressProvider } from '@/context/WatchProgressContext';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Marvel Multiverse Screen Archive | Film & Series Encyclopedia',
  description:
    'Comprehensive Marvel screen encyclopedia exploring films, series, characters, timelines, and multiverse connections across MCU, Fox X-Men, Sony Spider-Verse, and Defenders.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0D0F14] text-[#F5F0E6]">
        <LanguageProvider>
          <WatchProgressProvider>
            <AdaptiveShell>{children}</AdaptiveShell>
          </WatchProgressProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
