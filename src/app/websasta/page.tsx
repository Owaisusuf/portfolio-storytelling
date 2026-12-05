import { FAQSection } from '@/components/websasta/FAQSection';
import { FinalCTA } from '@/components/websasta/FinalCTA';
import { GuarrentBentoSection } from '@/components/websasta/GuarrentBentoSection';
import { HeroSection } from '@/components/websasta/HeroSection';
import { LeadForm } from '@/components/websasta/LeadForm';
import { PortfolioSection } from '@/components/websasta/PortfolioSection';
import { PricingSection } from '@/components/websasta/PricingSection';
import { ProcessTimeline } from '@/components/websasta/ProcessTimeline';
import { ServicesSection } from '@/components/websasta/ServicesSection';
import { TrustStrip } from '@/components/websasta/TrustStrip';
import { WebSastaFooter } from '@/components/websasta/WebSastaFooter';
import { WebSastaNavbar } from '@/components/websasta/WebSastaNavbar';
import { WhatsAppButton } from '@/components/websasta/WhatsAppButton';
import { WhyWebSasta } from '@/components/websasta/WhyWebSasta';
import { WEBSISTA_SITE } from '@/lib/websasta/config';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${WEBSISTA_SITE.baseUrl}#organization`,
      name: WEBSISTA_SITE.brand,
      url: WEBSISTA_SITE.baseUrl,
      email: WEBSISTA_SITE.email,
      telephone: '+919149691391',
      slogan: WEBSISTA_SITE.tagline,
      areaServed: ['Kashmir', 'India'],
      sameAs: [WEBSISTA_SITE.social.instagramUrl],
    },
    {
      '@type': 'WebPage',
      '@id': `${WEBSISTA_SITE.baseUrl}#webpage`,
      url: WEBSISTA_SITE.baseUrl,
      name: WEBSISTA_SITE.seo.title,
      description: WEBSISTA_SITE.seo.description,
      isPartOf: { '@id': `${WEBSISTA_SITE.baseUrl}#organization` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'owaisism.in',
          item: WEBSISTA_SITE.parentDomain,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'WebSasta',
          item: WEBSISTA_SITE.baseUrl,
        },
      ],
    },
    {
      '@type': 'Service',
      serviceType: 'Website Development, Graphic Design & Tech Support',
      provider: { '@id': `${WEBSISTA_SITE.baseUrl}#organization` },
      areaServed: ['Kashmir', 'India'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'WebSasta Packages',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Landing Page Design',
            price: '999',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Business Website Development',
            price: '2999',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Custom & Unlimited Website',
            price: '4999',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Design & Tech Support',
            price: '199',
            priceCurrency: 'INR',
          },
        ],
      },
    },
  ],
};

export default function WebSastaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0071E3] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <WebSastaNavbar />

      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <GuarrentBentoSection />
        <PortfolioSection />
        <ServicesSection />
        <PricingSection />
        <WhyWebSasta />
        <ProcessTimeline />
        <LeadForm />
        <FAQSection />
        <FinalCTA />
      </main>

      <WebSastaFooter />
      <WhatsAppButton />
    </>
  );
}
