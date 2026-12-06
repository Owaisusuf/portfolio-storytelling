'use client';

import {
  ArrowUpRight,
  Code2,
  Globe,
  Layers,
  LayoutTemplate,
  PenTool,
  RefreshCw,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceOption } from '@/lib/websasta/config';
import { ScrollReveal } from './ScrollReveal';

const SERVICE_ICONS = [
  LayoutTemplate,
  Globe,
  PenTool,
  RefreshCw,
  Code2,
  ShoppingBag,
  Wrench,
];

export function ServicesSection() {
  function handleSelectService(service: ServiceOption) {
    window.dispatchEvent(
      new CustomEvent('websasta:select-service', {
        detail: { service },
      })
    );
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="services"
      className="overflow-x-clip bg-[var(--ws-bg)] py-24 text-[var(--ws-ink)] sm:py-32"
    >
      {/* Section Header */}
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-6 px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
            02 &middot; Capabilities
          </p>
          <h2 className="ws-display mt-3 text-[38px] font-medium leading-[0.95] tracking-[-0.04em] text-[var(--ws-ink-strong)] sm:text-[56px] lg:text-[72px]">
            <ScrollReveal variant="word-mask">Our Services</ScrollReveal>
          </h2>
        </div>

        <a
          href="#enquiry"
          className="ws-focus group inline-flex items-center gap-2 rounded-full border border-[var(--ws-border-strong)] px-6 py-2.5 text-sm font-medium text-[var(--ws-ink-strong)] transition-all duration-200 hover:bg-[var(--ws-ink-strong)] hover:text-[var(--ws-bg)]"
        >
          Start a Project
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Full-Width Stacked Hairline Rows matching Kokabe alternating slide-in + hover sweep */}
      <div className="border-t border-[var(--ws-border)]">
        {SERVICES.map((service, idx) => {
          const IconComponent = SERVICE_ICONS[idx % SERVICE_ICONS.length] || Layers;
          return (
            <ScrollReveal
              key={service.number}
              variant={idx % 2 === 0 ? 'left' : 'right'}
              delayMs={idx * 45}
            >
              <button
                type="button"
                onClick={() => handleSelectService(service.serviceOption)}
                className="ws-focus group block w-full border-b border-[var(--ws-border)] text-left transition-colors duration-300 hover:bg-[var(--ws-surface-hover)]"
              >
                <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-4 py-7 sm:px-6 sm:py-9 lg:flex-row lg:items-center lg:gap-8 lg:px-8">
                  {/* Left Oversized Display Title */}
                  <div className="flex min-w-0 flex-1 items-baseline gap-4 transition-transform duration-300 ease-out group-hover:translate-x-2">
                    <span className="ws-tabular text-xs font-medium tracking-[0.16em] text-[var(--ws-subtle)]">
                      {service.number}
                    </span>
                    <h3 className="ws-display text-[32px] font-medium leading-[0.95] tracking-[-0.04em] text-[var(--ws-ink-strong)] transition-colors duration-300 group-hover:text-[var(--ws-accent)] sm:text-[54px] lg:text-[74px]">
                      {service.title}
                    </h3>
                  </div>

                  {/* Right Description + Circular Badge matching Kokabe */}
                  <div className="flex items-center justify-between gap-6 lg:w-[480px] lg:shrink-0 lg:justify-end">
                    <p className="max-w-[36ch] text-sm leading-relaxed text-[var(--ws-muted)] lg:text-right lg:text-[15px]">
                      {service.summary}
                    </p>
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--ws-border)] text-[var(--ws-ink-strong)] transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--ws-border-strong)] group-hover:bg-[var(--ws-ink-strong)] group-hover:text-[var(--ws-bg)] sm:h-[60px] sm:w-[60px]">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </ScrollReveal>
          );
        })}
      </div>

      <div className="mx-auto mt-6 max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <p className="text-xs text-[var(--ws-subtle)]">
          Custom development, unlimited builds, and e-commerce projects are scoped individually with
          a clear upfront quotation. Tap any service above to preselect it in the enquiry form.
        </p>
      </div>
    </section>
  );
}
