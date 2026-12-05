import type { Metadata } from 'next';
import { WebSastaLandingPage } from '@/components/websasta/WebSastaLandingPage';
import { WEBSISTA_SITE } from '@/lib/websasta/config';

export const metadata: Metadata = {
  title: WEBSISTA_SITE.seo.title,
  description: WEBSISTA_SITE.seo.description,
  alternates: {
    canonical: WEBSISTA_SITE.parentDomain,
  },
  openGraph: {
    title: WEBSISTA_SITE.seo.title,
    description: WEBSISTA_SITE.seo.description,
    url: WEBSISTA_SITE.parentDomain,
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

export default function HomePage() {
  return (
    <div className="ws-root min-h-screen">
      <WebSastaLandingPage pageUrl={WEBSISTA_SITE.parentDomain} />
    </div>
  );
}
