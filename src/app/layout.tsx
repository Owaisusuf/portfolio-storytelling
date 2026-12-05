import type { Metadata } from 'next';
import { Geist, Space_Grotesk } from 'next/font/google';
import { WEBSISTA_SITE } from '@/lib/websasta/config';
import './globals.css';
import './websasta/websasta.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const geistSans = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-geist-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://owaisism.in'),
  title: WEBSISTA_SITE.seo.title,
  description: WEBSISTA_SITE.seo.description,
  icons: {
    icon: [{ url: '/websasta/brand/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/websasta/brand/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${geistSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
