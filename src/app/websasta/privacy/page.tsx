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
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[var(--ws-muted)]">
          Applies to enquiries and services offered via{' '}
          <span className="font-medium text-[var(--ws-ink-strong)]">owaisism.in</span> and{' '}
          <span className="font-medium text-[var(--ws-ink-strong)]">owaisism.in/websasta</span>.
        </p>

        <div className="mt-10 space-y-8 border-t border-[var(--ws-border)] pt-10 text-sm leading-relaxed text-[var(--ws-muted)] sm:text-base">
          <section>
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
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
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
              2. How We Use Information
            </h2>
            <p className="mt-2">
              Your details are sent directly to{' '}
              <span className="text-[var(--ws-ink-strong)]">{WEBSISTA_SITE.email}</span> solely to
              review your request, prepare a quotation, and communicate with you via phone,
              WhatsApp, or email. We do not sell customer data or subscribe you to promotional lists
              without separate consent.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
              3. Security Practices
            </h2>
            <p className="mt-2">
              Form submissions are validated server-side and delivered over encrypted HTTPS
              connections using transactional email infrastructure.
            </p>
          </section>

          <section>
            <h2 className="ws-display text-xl font-semibold text-[var(--ws-ink-strong)]">
              4. Contact &amp; Data Requests
            </h2>
            <p className="mt-2">
              For questions or data deletion requests, email{' '}
              <a
                href={WEBSISTA_SITE.emailHref}
                className="text-[var(--ws-ink-strong)] underline"
              >
                {WEBSISTA_SITE.email}
              </a>{' '}
              or call/WhatsApp{' '}
              <a
                href={WEBSISTA_SITE.phoneHref}
                className="text-[var(--ws-ink-strong)] underline"
              >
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
