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
    <div className="min-h-screen bg-[var(--ws-bg)] text-[var(--ws-ink)]">
      <header className="border-b border-[var(--ws-border)]">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="ws-display ws-focus text-xl font-bold tracking-[-0.04em] text-[var(--ws-ink-strong)]"
          >
            websasta<span className="text-[var(--ws-accent)]">.</span>
          </Link>
          <Link
            href="/"
            className="ws-focus inline-flex items-center gap-2 text-sm font-medium text-[var(--ws-muted)] hover:text-[var(--ws-ink-strong)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to WebSasta
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
          Legal
        </p>
        <h1 className="ws-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ws-ink-strong)] sm:text-5xl">
          Terms &amp; Project Conditions
        </h1>
        <p className="mt-4 text-sm text-[var(--ws-muted)]">
          Project workflow terms for WebSasta services at{' '}
          <span className="font-medium text-[var(--ws-ink-strong)]">owaisism.in</span> and{' '}
          <span className="font-medium text-[var(--ws-ink-strong)]">owaisism.in/websasta</span>.
        </p>

        <div className="mt-10 space-y-8 border-t border-[var(--ws-border)] pt-10 text-sm leading-relaxed text-[var(--ws-muted)] sm:text-base">
          <section>
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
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
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
              2. Domain &amp; Hosting Exclusions
            </h2>
            <p className="mt-2">
              Domain registration and web hosting charges are separate from design, development,
              and tech support fees unless explicitly included in writing.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
              3. Advance Payment &amp; Remaining Balance
            </h2>
            <p className="mt-2">
              A 50% advance payment is required after scope confirmation before work begins. The
              remaining balance is payable after preview approval and before final launch or
              handover.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
              4. Revisions &amp; Delivery Timelines
            </h2>
            <p className="mt-2">
              Landing Pages include one revision round and Business Websites include two revision
              rounds within the agreed scope. Estimated timelines begin after receiving the
              confirmed scope, 50% advance payment, and required client content.
            </p>
          </section>

          <section className="rounded-2xl border border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] p-5">
            <h2 className="ws-display text-base font-semibold text-[var(--ws-ink-strong)]">
              Policies Requiring Business-Owner Confirmation
            </h2>
            <p className="mt-2 text-sm text-[var(--ws-muted)]">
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
