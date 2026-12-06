import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { WEBSISTA_SITE } from '@/lib/websasta/config';
import './globals.css';
import './websasta/websasta.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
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
    <html lang="en" className={plusJakartaSans.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
