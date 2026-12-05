import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { WEBSISTA_SITE } from '@/lib/websasta/config';

export const metadata: Metadata = {
  title: 'Terms & Project Conditions | WebSasta',
  description:
    'Project scope, starting prices, advance payment, revision limits, delivery timelines, and handover terms for WebSasta.',
  alternates: {
    canonical: WEBSISTA_SITE.termsUrl,
  },
};

export default function WebSastaTermsPage() {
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
          Terms &amp; Project Conditions
        </h1>
        <p className="mt-4 text-sm text-[#6E6E73]">
          Project workflow terms for WebSasta services at{' '}
          <span className="font-medium text-[#1D1D1F]">owaisism.in/websasta</span>.
        </p>

        <div className="mt-10 space-y-8 border-t border-black/10 pt-10 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              1. Starting Prices &amp; Project Scope
            </h2>
            <p className="mt-2">
              Published starting prices (Landing Page from ₹999, Business Website from ₹2,999,
              Custom &amp; Unlimited Websites from ₹4,999, and Design &amp; Tech Support from ₹199)
              reflect starter scopes. Final pricing is confirmed in a written quotation based on
              requirements.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              2. Domain &amp; Hosting Exclusions
            </h2>
            <p className="mt-2">
              Domain registration and web hosting charges are separate from design, development,
              and tech support fees unless explicitly included in writing.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              3. Advance Payment &amp; Remaining Balance
            </h2>
            <p className="mt-2">
              A 50% advance payment is required after scope confirmation before work begins. The
              remaining balance is payable after preview approval and before final launch or
              handover.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[#1D1D1F]">
              4. Revisions &amp; Delivery Timelines
            </h2>
            <p className="mt-2">
              Landing Pages include one revision round and Business Websites include two revision
              rounds within the agreed scope. Estimated timelines begin after receiving the
              confirmed scope, 50% advance payment, and required client content.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-5">
            <h2 className="ws-display text-base font-semibold text-[#1D1D1F]">
              Policies Requiring Business-Owner Confirmation
            </h2>
            <p className="mt-2 text-sm text-[#6E6E73]">
              Specific terms covering project cancellation, advance refund eligibility, ongoing
              maintenance retainers, and source-code / IP transfer are agreed directly in
              individual project quotations until studio-wide terms are approved for publication.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
