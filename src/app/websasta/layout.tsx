import type { Metadata } from 'next';
import { Geist, Space_Grotesk } from 'next/font/google';
import { WEBSISTA_SITE } from '@/lib/websasta/config';
import './websasta.css';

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
  title: WEBSISTA_SITE.seo.title,
  description: WEBSISTA_SITE.seo.description,
  alternates: {
    canonical: WEBSISTA_SITE.baseUrl,
  },
  icons: {
    icon: [{ url: '/websasta/brand/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/websasta/brand/favicon.svg',
  },
  openGraph: {
    title: WEBSISTA_SITE.seo.title,
    description: WEBSISTA_SITE.seo.description,
    url: WEBSISTA_SITE.baseUrl,
    siteName: WEBSISTA_SITE.brand,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: WEBSISTA_SITE.seo.ogImage,
        width: 1200,
        height: 630,
        alt: 'WebSasta — Smart Design. Small Price.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: WEBSISTA_SITE.seo.title,
    description: WEBSISTA_SITE.seo.description,
    images: [WEBSISTA_SITE.seo.ogImage],
  },
};

export default function WebSastaRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${spaceGrotesk.variable} ${geistSans.variable} ws-root min-h-screen`}>
      {children}
    </div>
  );
}
