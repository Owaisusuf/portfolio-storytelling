import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { WEBSISTA_SITE } from '@/lib/websasta/config';

export const metadata: Metadata = {
  title: 'Privacy Policy | WebSasta',
  description:
    'How WebSasta collects and handles customer enquiry information submitted through owaisism.in/websasta.',
  alternates: {
    canonical: WEBSISTA_SITE.privacyUrl,
  },
};

export default function WebSastaPrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <header className="border-b border-black/8 bg-white">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/websasta"
            className="ws-display ws-focus-light text-lg font-bold tracking-tight text-[#1D1D1F]"
          >
            websasta<span className="text-[#0071E3]">.</span>
          </Link>
          <Link
            href="/websasta"
            className="ws-focus-light inline-flex items-center gap-2 text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to WebSasta
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">Legal</p>
        <h1 className="ws-display mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#6E6E73]">
          Applies to enquiries and services offered via{' '}
          <span className="font-medium text-[#1D1D1F]">owaisism.in/websasta</span>.
        </p>

        <div className="mt-10 space-y-8 border-t border-black/10 pt-10 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry on WebSasta, we collect your full name, business name,
              mobile or WhatsApp number, required service, and any optional details you provide
              such as email address, website or Instagram link, budget range, and project or
              support notes. Campaign attribution tags (UTM parameters) are included when present
              in the URL.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              2. How We Use Information
            </h2>
            <p className="mt-2">
              Your details are sent directly to <span className="text-[#1D1D1F]">{WEBSISTA_SITE.email}</span>{' '}
              solely to review your request, prepare a quotation, and communicate with you via
              phone, WhatsApp, or email. We do not sell customer data or subscribe you to
              promotional lists without separate consent.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              3. Security Practices
            </h2>
            <p className="mt-2">
              Form submissions are validated server-side and delivered over encrypted HTTPS
              connections using transactional email infrastructure.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              4. Contact &amp; Data Requests
            </h2>
            <p className="mt-2">
              For questions or data deletion requests, email{' '}
              <a href={WEBSISTA_SITE.emailHref} className="text-[#0071E3] underline">
                {WEBSISTA_SITE.email}
              </a>{' '}
              or call/WhatsApp{' '}
              <a href={WEBSISTA_SITE.phoneHref} className="text-[#0071E3] underline">
                {WEBSISTA_SITE.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
