export interface PortfolioProject {
  id: string;
  number: string;
  name: string;
  industry: string;
  description: string;
  liveUrl: string;
  coverImage: string;
  width: number;
  height: number;
  alt: string;
  artworkType: 'project artwork' | 'design concept' | 'live screenshot';
  accentColor: string;
  themeSurface: string;
  displayOrder: number;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  note?: string;
}

export interface PricingPackage {
  id: string;
  title: string;
  badge?: string;
  priceLabel: string;
  pricePrefix: string;
  startingAmount: number;
  serviceOption: ServiceOption;
  delivery: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SERVICE_OPTIONS = [
  'Landing Page',
  'Business Website',
  'Custom / Unlimited Website',
  'Graphic Design',
  'Website Redesign',
  'Tech Support & Maintenance',
  'Other / Not Sure',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  'Under ₹1,000',
  '₹1,000–₹3,000',
  '₹3,000–₹5,000',
  '₹5,000–₹15,000',
  '₹15,000+ / Custom Scope',
  'Need a quotation',
] as const;

export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export const WEBSISTA_SITE = {
  brand: 'WebSasta',
  wordmark: 'websasta.',
  tagline: 'Smart Design. Small Price.',
  positioning: 'Clean digital design, websites, and technical support at practical prices.',
  parentDomain: 'https://owaisism.in',
  baseUrl: 'https://owaisism.in/websasta',
  privacyUrl: 'https://owaisism.in/websasta/privacy',
  termsUrl: 'https://owaisism.in/websasta/terms',
  phoneDisplay: '+91 9149691391',
  phoneHref: 'tel:+919149691391',
  whatsappNumber: '919149691391',
  whatsappBaseUrl: 'https://wa.me/919149691391',
  email: 'websasta10@gmail.com',
  emailHref: 'mailto:websasta10@gmail.com',
  defaultWhatsappMessage:
    "Hi WebSasta! I'm interested in your website, design, or tech support services. Please share more details.",
  social: {
    instagramHandle: 'websasta',
    instagramUrl: 'https://instagram.com/websasta',
  },
  seo: {
    title: 'Affordable Website Design & Tech Support in Kashmir & India | WebSasta',
    description:
      'Clean landing pages from ₹999, business websites from ₹2,999, custom unlimited builds, graphic design from ₹199 and reliable tech support by WebSasta.',
    ogImage: '/websasta/brand/og-image.webp',
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || WEBSISTA_SITE.defaultWhatsappMessage);
  return `${WEBSISTA_SITE.whatsappBaseUrl}?text=${text}`;
}

export function buildServiceWhatsAppUrl(service: string): string {
  return buildWhatsAppUrl(
    `Hi WebSasta! I'm interested in your ${service} service. Please share details and next steps.`
  );
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'fm-cab-service',
    number: '01',
    name: 'FM Cab Service',
    industry: 'Taxi & Travel',
    description: 'A digital presence for a taxi and travel service business.',
    liveUrl: 'https://fmcabservice.in',
    coverImage: '/websasta/projects/fmcabservice/cover.webp',
    width: 1024,
    height: 1024,
    alt: 'FM Cab Service promotional artwork showing a mobile website mockup and white taxi cab',
    artworkType: 'project artwork',
    accentColor: '#EAB308',
    themeSurface: '#F5F5F7',
    displayOrder: 1,
  },
  {
    id: 'map-advertisers',
    number: '02',
    name: 'MAP Advertisers',
    industry: 'Printing & Branding',
    description: 'A business website for printing, advertising and branding services.',
    liveUrl: 'https://mapadvertisers.in',
    coverImage: '/websasta/projects/mapadvertisers/cover.webp',
    width: 1024,
    height: 1024,
    alt: 'MAP Advertisers promotional artwork featuring a large-format printer and branding services',
    artworkType: 'project artwork',
    accentColor: '#9333EA',
    themeSurface: '#F5F5F7',
    displayOrder: 2,
  },
  {
    id: 'kss-ventures',
    number: '03',
    name: 'KSS Ventures',
    industry: 'Solar & Energy',
    description: 'A business website for a solar and energy solutions company.',
    liveUrl: 'https://kssventures.com',
    coverImage: '/websasta/projects/kssventures/cover.webp',
    width: 1024,
    height: 745,
    alt: 'KSS Ventures solar website design concept showing rooftop solar panels and clean branding',
    artworkType: 'design concept',
    accentColor: '#16A34A',
    themeSurface: '#F5F5F7',
    displayOrder: 3,
  },
  {
    id: 'the-lost-wonders',
    number: '04',
    name: 'The Lost Wonders',
    industry: 'Travel & Tourism',
    description: 'A digital presence for a travel and tourism business.',
    liveUrl: 'https://thelostwonders.in',
    coverImage: '/websasta/projects/thelostwonders/cover.webp',
    width: 1024,
    height: 682,
    alt: 'The Lost Wonders Kashmir travel website design concept featuring Dal Lake and mountain landscapes',
    artworkType: 'design concept',
    accentColor: '#0071E3',
    themeSurface: '#F5F5F7',
    displayOrder: 4,
  },
];

export const TRUST_INDICATORS: string[] = [
  'Real Client Projects',
  'Transparent Pricing',
  'Mobile-First Craft',
  'Tech Support Included',
  'Preview Before Final Payment',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Landing Page Design',
    summary: 'Focused single-page websites engineered for clarity, speed and conversion.',
  },
  {
    number: '02',
    title: 'Business Website Development',
    summary: 'Structured multi-page websites that build credibility across desktop and mobile.',
  },
  {
    number: '03',
    title: 'Custom & Unlimited Web Builds',
    summary:
      'Unlimited pages, e-commerce catalogs, booking systems and tailored web applications.',
    note: 'Scoped cleanly for your exact business requirements without rigid limits.',
  },
  {
    number: '04',
    title: 'Tech Support & Website Maintenance',
    summary:
      'Bug fixes, domain and hosting setup, speed optimisation, SSL, email setup and ongoing updates for any website.',
    note: 'Available for both new WebSasta builds and existing client websites.',
  },
  {
    number: '05',
    title: 'Graphic Design & Brand Kits',
    summary: 'Social media creatives, promotional posters, pitch graphics and brand assets.',
  },
  {
    number: '06',
    title: 'Website Redesign',
    summary: 'Modernise outdated websites with refined typography, layout precision and mobile polish.',
    note: 'Website redesign pricing is based on project requirements.',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'landing-page',
    title: 'Landing Page',
    badge: 'Starter',
    pricePrefix: 'Starting at',
    priceLabel: '₹999',
    startingAmount: 999,
    serviceOption: 'Landing Page',
    delivery: '2–3 working days',
    features: [
      'One-page website (expandable anytime)',
      'Up to 4 structured sections',
      'Mobile-responsive design',
      'WhatsApp & Instagram links',
      'Direct enquiry form',
      'One revision included',
    ],
    ctaLabel: 'Get My Landing Page',
  },
  {
    id: 'business-website',
    title: 'Business Website',
    badge: 'Most Popular',
    pricePrefix: 'Starting at',
    priceLabel: '₹2,999',
    startingAmount: 2999,
    serviceOption: 'Business Website',
    delivery: '4–6 working days',
    features: [
      'Up to 5 pages (more addable anytime)',
      'Mobile-responsive design',
      'Contact form with email delivery',
      'WhatsApp & social integration',
      'Google Maps where applicable',
      'Basic on-page SEO & two revisions',
    ],
    ctaLabel: 'Build My Website',
    featured: true,
  },
  {
    id: 'custom-unlimited',
    title: 'Custom & Unlimited',
    badge: 'No Limits',
    pricePrefix: 'Starting at',
    priceLabel: '₹4,999',
    startingAmount: 4999,
    serviceOption: 'Custom / Unlimited Website',
    delivery: 'Scoped timeline',
    features: [
      'Unlimited pages & custom sections',
      'E-commerce catalogs or booking flows',
      'Custom integrations & workflows',
      'Refined motion & Apple-grade polish',
      'Technical SEO & speed optimisation',
      'Priority revisions & tech support',
    ],
    ctaLabel: 'Plan My Custom Site',
  },
  {
    id: 'graphic-and-support',
    title: 'Design & Tech Support',
    badge: 'Flexible',
    pricePrefix: 'Starting at',
    priceLabel: '₹199',
    startingAmount: 199,
    serviceOption: 'Tech Support & Maintenance',
    delivery: 'Same-day / Scope',
    features: [
      'Social media & Instagram creatives (from ₹199)',
      'Website bug fixes & layout repairs',
      'Domain, DNS & hosting troubleshooting',
      'Speed optimisation & mobile fixes',
      'Ongoing design & tech support retainers',
    ],
    ctaLabel: 'Book Design or Support',
  },
];

export const UNLIMITED_CAPABILITIES: string[] = [
  'Unlimited Pages & Custom Sections',
  'E-Commerce & Product Catalogs',
  'Booking & Appointment Systems',
  'Website Bug Fixes & Tech Support',
  'Domain, DNS & Hosting Setup',
  'Speed & Core Web Vitals Tuning',
  'Website Redesigns & Refreshes',
  'Monthly Design & Support Retainers',
];

export const PRICING_CONDITIONS: string[] = [
  'Domain and hosting charges are separate.',
  'Final pricing depends on project scope.',
  'Additional pages, features and revisions are quoted transparently upfront.',
  'Delivery timelines begin after receiving required content, confirmed scope and 50% advance payment.',
];

export const WHY_WEBSISTA_POINTS: string[] = [
  'Clean, refined UI at practical prices',
  'Mobile-first engineering',
  'Transparent pricing with zero hidden fees',
  'Clear project scope before starting',
  'Dedicated tech support on every project',
  'Real portfolio work you can verify live',
  'Preview before final payment',
  'Scalable from ₹999 to unlimited custom builds',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Share Requirements',
    description: 'Tell us about your business, goals or technical issue.',
  },
  {
    number: '02',
    title: 'Confirm Scope',
    description: 'Review the final quotation and estimated delivery timeline.',
  },
  {
    number: '03',
    title: 'Pay 50% Advance',
    description: 'Work begins once we receive the advance and required content.',
  },
  {
    number: '04',
    title: 'Review Preview',
    description: 'Inspect a working preview and request agreed revisions.',
  },
  {
    number: '05',
    title: 'Launch & Support',
    description: 'Pay the remaining balance after approval for launch and handover.',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How much does a website cost?',
    answer:
      'Landing pages start at ₹999, business websites start at ₹2,999, and custom unlimited builds start at ₹4,999. Graphic design and tech support start from ₹199 based on scope.',
  },
  {
    question: 'What if I need more pages, e-commerce or tech support for an existing site?',
    answer:
      'There are no fixed ceilings. Choose Custom & Unlimited or Design & Tech Support — we handle unlimited pages, online stores, bug fixes, hosting setup and ongoing maintenance.',
  },
  {
    question: 'Are domain and hosting included?',
    answer: 'No. Domain registration and hosting charges are separate.',
  },
  {
    question: 'How long does website development take?',
    answer:
      'Landing pages take 2–3 working days and business websites take 4–6 working days after receiving required content and advance payment. Custom builds and urgent fixes are scheduled per scope.',
  },
  {
    question: 'Do I need to pay the full amount upfront?',
    answer:
      'No. A 50% advance is required to begin. The remaining balance is paid after preview approval and before final handover.',
  },
  {
    question: 'Will my website work on mobile phones?',
    answer: 'Yes. Every website is built mobile-first and tested across phones, tablets and desktops.',
  },
  {
    question: 'Can I request changes?',
    answer:
      'Landing pages include one revision, business websites include two revisions, and custom builds include priority revisions aligned to scope.',
  },
  {
    question: 'Do you work with businesses outside Kashmir?',
    answer: 'Yes. WebSasta provides web design, development and tech support across India.',
  },
  {
    question: 'How can I contact WebSasta from any phone or computer?',
    answer:
      'Use the enquiry form right on this page (no email app required), message us on WhatsApp (+91 9149691391), DM @websasta on Instagram, or call directly.',
  },
];
