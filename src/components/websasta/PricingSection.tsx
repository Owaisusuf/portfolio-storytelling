'use client';

import { ArrowUpRight, Check, Infinity as InfinityIcon, MessageCircle } from 'lucide-react';
import { trackWebSastaEvent } from '@/lib/websasta/analytics';
import {
  buildServiceWhatsAppUrl,
  PRICING_CONDITIONS,
  PRICING_PACKAGES,
  UNLIMITED_CAPABILITIES,
  type ServiceOption,
} from '@/lib/websasta/config';
import { Reveal } from './Reveal';

function selectServiceAndScroll(service: ServiceOption) {
  trackWebSastaEvent('pricing_cta_click', { service });
  window.dispatchEvent(
    new CustomEvent('websasta:select-service', {
      detail: { service },
    })
  );
  const el = document.getElementById('enquiry');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-white py-20 text-[#1D1D1F] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">
              Transparent &amp; Scalable Plans
            </p>
            <h2
              id="pricing-heading"
              className="ws-display mt-3 text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#1D1D1F]"
            >
              Premium look.
              <br />
              Practical pricing.
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#6E6E73] sm:text-base">
              Start at ₹999 or scale to unlimited pages, online stores, bug fixes and ongoing tech
              support — every requirement is covered.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
          {PRICING_PACKAGES.map((pkg, index) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <Reveal key={pkg.id} delayMs={index * 55} className="flex">
                <article
                  className={`flex w-full flex-col justify-between rounded-[26px] p-6 sm:p-7 ${
                    isFeatured
                      ? 'bg-[#0B223F] text-white shadow-[0_24px_48px_-16px_rgba(11,34,63,0.3)]'
                      : 'border border-[#0B223F]/10 bg-[#F3F7FD] text-[#0F1B2D]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="ws-display text-lg font-bold tracking-tight">{pkg.title}</h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          isFeatured
                            ? 'bg-[#1668E3] text-white'
                            : 'border border-black/10 bg-white text-[#1D1D1F]'
                        }`}
                      >
                        {pkg.badge || pkg.delivery}
                      </span>
                    </div>

                    <div className="mt-5 border-b border-current/12 pb-5">
                      <p
                        className={`text-xs font-medium uppercase tracking-[0.12em] ${
                          isFeatured ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                        }`}
                      >
                        {pkg.pricePrefix}
                      </p>
                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <p className="ws-display ws-tabular text-4xl font-bold tracking-[-0.03em]">
                          {pkg.priceLabel}
                        </p>
                        <span
                          className={`text-xs font-medium ${
                            isFeatured ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                          }`}
                        >
                          {pkg.delivery}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm leading-snug">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? 'text-[#2997FF]' : 'text-[#0071E3]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={isFeatured ? 'text-white/90' : 'text-[#1D1D1F]/90'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => selectServiceAndScroll(pkg.serviceOption)}
                      className={`ws-btn ws-focus-light flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${
                        isFeatured
                          ? 'bg-[#0071E3] text-white hover:bg-[#0077ED]'
                          : 'bg-[#1D1D1F] text-white hover:bg-[#0071E3]'
                      }`}
                    >
                      {pkg.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildServiceWhatsAppUrl(pkg.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWebSastaEvent('whatsapp_click', { location: `pricing_${pkg.id}` })
                      }
                      className={`ws-btn flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold ${
                        isFeatured
                          ? 'border-white/18 text-[#A1A1A6] hover:border-white/40 hover:text-white'
                          : 'border-black/12 bg-white text-[#1D1D1F] hover:border-[#0071E3] hover:text-[#0071E3]'
                      }`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp about {pkg.title}
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Custom Unlimited & Tech Support Card */}
        <div className="mt-10 rounded-[28px] bg-[#0B223F] p-7 text-white sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                <InfinityIcon className="h-4 w-4" aria-hidden="true" />
                Unlimited Scale &amp; Support
              </div>
              <h3 className="ws-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Need unlimited pages, e-commerce or tech support?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                No project is too small or too complex. Tell us what you need and get a clean,
                itemised quotation.
              </p>
              <button
                type="button"
                onClick={() => selectServiceAndScroll('Custom / Unlimited Website')}
                className="ws-btn ws-focus-dark mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1668E3] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6]"
              >
                Request Custom Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ul className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7">
              {UNLIMITED_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-[#113159] px-4 py-3 text-sm font-medium text-white"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-black/8 bg-[#F5F5F7] p-6 sm:p-7">
          <h3 className="ws-display text-xs font-bold uppercase tracking-[0.14em] text-[#1D1D1F]">
            Pricing Conditions
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#6E6E73] sm:grid-cols-2">
            {PRICING_CONDITIONS.map((condition) => (
              <li key={condition} className="flex items-start gap-2">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071E3]"
                  aria-hidden="true"
                />
                <span>{condition}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
