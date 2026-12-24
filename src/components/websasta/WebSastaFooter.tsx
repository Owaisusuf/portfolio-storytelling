import Link from 'next/link';
import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, WEBSISTA_SITE } from '@/lib/websasta/config';
import { EmailActionButton } from './EmailActionButton';
import { ScrollReveal } from './ScrollReveal';

export function WebSastaFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--ws-bg)] pb-10 pt-14 text-[var(--ws-ink)] sm:pt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Giant Centered Hero Footer Title matching Kokabe CONTACT US */}
        <ScrollReveal variant="up" className="text-center">
          <a
            href="#enquiry"
            className="ws-display ws-focus inline-block text-[40px] font-semibold uppercase leading-[0.96] tracking-[-0.03em] text-[var(--ws-ink-strong)] transition-opacity hover:opacity-75 sm:text-[64px] lg:text-[84px]"
          >
            CONTACT US
          </a>
        </ScrollReveal>

        {/* 3-Column Studio Contact Row matching Kokabe .contact-info */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Col 1: Brand + Solid White WhatsApp Pill CTA */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="ws-display ws-focus text-2xl font-bold tracking-[-0.04em] text-[var(--ws-ink-strong)]"
            >
              websasta<span className="text-[var(--ws-accent)]">.</span>
            </Link>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="ws-focus inline-flex h-12 items-center gap-3 rounded-full bg-[var(--ws-pill-bg)] pl-4 pr-6 text-sm font-bold text-[var(--ws-pill-ink)] transition-opacity hover:opacity-90"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#080F1D] text-[#D0FF00]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                Reach us on WhatsApp
              </a>
            </div>
          </div>

          {/* Col 2: Location + Circular Social Buttons */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
              Studio
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ws-muted)]">
              Srinagar, Kashmir &middot; Independent Studio serving businesses across India
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={WEBSISTA_SITE.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @websasta"
                className="ws-focus inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ws-border)] text-[var(--ws-ink-strong)] transition-colors hover:border-[var(--ws-border-strong)] hover:bg-[var(--ws-surface-hover)]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp WebSasta"
                className="ws-focus inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ws-border)] text-[var(--ws-ink-strong)] transition-colors hover:border-[var(--ws-border-strong)] hover:bg-[var(--ws-surface-hover)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={WEBSISTA_SITE.phoneHref}
                aria-label="Call +91 9149691391"
                className="ws-focus inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ws-border)] text-[var(--ws-ink-strong)] transition-colors hover:border-[var(--ws-border-strong)] hover:bg-[var(--ws-surface-hover)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <EmailActionButton
                className="ws-focus inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ws-border)] text-[var(--ws-ink-strong)] transition-colors hover:border-[var(--ws-border-strong)] hover:bg-[var(--ws-surface-hover)]"
              >
                <span className="sr-only">Email {WEBSISTA_SITE.email}</span>
                <Mail className="h-4 w-4" aria-hidden="true" />
              </EmailActionButton>
            </div>
          </div>

          {/* Col 3: Direct Inquiry */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
              Inquiry
            </p>
            <div className="mt-2.5 flex flex-col items-start gap-2 text-sm">
              <EmailActionButton className="ws-focus text-[var(--ws-ink-strong)] hover:underline">
                {WEBSISTA_SITE.email}
              </EmailActionButton>
              <a
                href={WEBSISTA_SITE.phoneHref}
                className="ws-focus ws-tabular text-[var(--ws-muted)] hover:text-[var(--ws-ink-strong)]"
              >
                {WEBSISTA_SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Sub-Footer matching Kokabe horizontal bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--ws-border)] pt-6 text-xs text-[var(--ws-subtle)] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} WebSasta &middot; {WEBSISTA_SITE.tagline}
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <a href="#hero" className="ws-focus hover:text-[var(--ws-ink-strong)]">
              Home
            </a>
            <a href="#work" className="ws-focus hover:text-[var(--ws-ink-strong)]">
              Work
            </a>
            <a href="#services" className="ws-focus hover:text-[var(--ws-ink-strong)]">
              Services
            </a>
            <a href="#pricing" className="ws-focus hover:text-[var(--ws-ink-strong)]">
              Pricing
            </a>
            <Link
              href="/resume"
              prefetch={false}
              className="ws-focus hover:text-[var(--ws-ink-strong)]"
            >
              Resume
            </Link>
            <Link
              href="/websasta/privacy"
              prefetch={false}
              className="ws-focus hover:text-[var(--ws-ink-strong)]"
            >
              Privacy
            </Link>
            <Link
              href="/websasta/terms"
              prefetch={false}
              className="ws-focus hover:text-[var(--ws-ink-strong)]"
            >
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
