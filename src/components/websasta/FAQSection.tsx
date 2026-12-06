'use client';

import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQS } from '@/lib/websasta/config';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="border-b border-[var(--ws-border)] bg-[var(--ws-bg)] py-20 text-[var(--ws-ink)] sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="ws-display text-[32px] font-bold leading-none tracking-[-0.04em] text-[var(--ws-ink-strong)] sm:text-[46px]">
            Ask Us Anything
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ws-muted)] sm:text-base">
            Clear answers on pricing, turnaround, revisions, custom builds, and technical support.
          </p>
        </div>

        {/* Centered 660px Accordion Stack matching Kokabe .kok-home-faqs */}
        <div className="mx-auto mt-12 max-w-[680px] space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] transition-colors duration-200"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="ws-focus flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5"
                >
                  <span className="ws-display text-base font-medium leading-snug tracking-[-0.02em] text-[var(--ws-ink-strong)] sm:text-[20px]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--ws-border-strong)] text-[var(--ws-ink-strong)]"
                  >
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="px-5 pb-5 pt-0 text-sm leading-relaxed text-[var(--ws-muted)] sm:px-6"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#enquiry"
            className="ws-focus group inline-flex items-center gap-2 rounded-full border border-[var(--ws-border-strong)] px-7 py-3 text-sm font-medium text-[var(--ws-ink-strong)] transition-all duration-200 hover:bg-[var(--ws-ink-strong)] hover:text-[var(--ws-bg)] active:scale-[0.97]"
          >
            Start a Project
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
