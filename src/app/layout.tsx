import type { Metadata } from 'next';
import {
  IBM_Plex_Mono,
  Manrope,
  Space_Grotesk,
  Tiro_Devanagari_Hindi,
} from 'next/font/google';
import { ArchitecturalMotion } from '@/components/editorial-motion';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { project } from '@/content/project';
import './globals.css';
import './editorial.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  subsets: ['devanagari', 'latin'],
  weight: ['400'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${project.name} — ${project.conceptTitle}`,
  description: project.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable} ${tiroDevanagari.variable}`}
    >
      <body className="vht-c2-body">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <ArchitecturalMotion />
      </body>
    </html>
  );
}
