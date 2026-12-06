'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import {
  PRICING_CONDITIONS,
  PRICING_PACKAGES,
  type ServiceOption,
} from '@/lib/websasta/config';
import { ScrollReveal } from './ScrollReveal';

export function PricingSection() {
  function handleChoosePackage(service: ServiceOption) {
    window.dispatchEvent(
      new CustomEvent('websasta:select-service', {
        detail: { service },
      })
    );
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="pricing"
      className="border-b border-[var(--ws-border)] bg-[var(--ws-bg)] py-14 text-[var(--ws-ink)] sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 sm:pb-10">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
              03 &middot; Transparent Scope
            </p>
            <h2 className="ws-display mt-3 text-[38px] font-medium leading-[0.95] tracking-[-0.04em] text-[var(--ws-ink-strong)] sm:text-[56px] lg:text-[72px]">
              <ScrollReveal variant="word-mask">Honest Pricing</ScrollReveal>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--ws-muted)]">
            Clear starting packages without artificial urgency or hidden charges. Every custom scope
            is confirmed in writing before work begins.
          </p>
        </div>

        {/* Hairline Editorial Pricing Ledger Grid */}
        <div className="grid grid-cols-1 border-l border-t border-[var(--ws-border)] md:grid-cols-2 lg:grid-cols-4">
          {PRICING_PACKAGES.map((pkg, idx) => (
            <ScrollReveal
              key={pkg.id}
              variant="up"
              delayMs={idx * 65}
              className="flex flex-col justify-between border-b border-r border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] p-6 transition-colors duration-200 hover:bg-[var(--ws-surface-hover)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-[var(--ws-subtle)]">{pkg.delivery}</span>
                  {pkg.badge && (
                    <span className="border border-[var(--ws-border-strong)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ws-ink-strong)]">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="ws-display mt-5 text-2xl font-semibold tracking-tight text-[var(--ws-ink-strong)]">
                  {pkg.title}
                </h3>

                <div className="mt-4 flex items-baseline gap-2 border-b border-[var(--ws-border)] pb-5">
                  <span className="text-xs text-[var(--ws-subtle)]">{pkg.pricePrefix}</span>
                  <span className="ws-display ws-tabular text-4xl font-semibold tracking-[-0.04em] text-[var(--ws-ink-strong)]">
                    {pkg.priceLabel}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-[var(--ws-muted)]">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--ws-ink-strong)]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => handleChoosePackage(pkg.serviceOption)}
                  className={`ws-focus group flex w-full items-center justify-between rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 active:scale-[0.98] ${
                    pkg.featured
                      ? 'bg-[var(--ws-pill-bg)] text-[var(--ws-pill-ink)] hover:opacity-90'
                      : 'border border-[var(--ws-border-strong)] text-[var(--ws-ink-strong)] hover:bg-[var(--ws-ink-strong)] hover:text-[var(--ws-bg)]'
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Disclosure Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3 border border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] p-5 text-xs text-[var(--ws-muted)] sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_CONDITIONS.map((note) => (
            <p key={note} className="leading-relaxed">
              &mdash; {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
