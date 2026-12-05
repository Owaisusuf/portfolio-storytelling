'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '@/lib/websasta/config';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-20 text-[#1D1D1F] sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="ws-display mt-3 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F]"
          >
            Clear answers before we start.
          </h2>
        </div>

        <div className="min-w-0 border-t border-black/10 lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question} className="border-b border-black/10">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="ws-focus-light flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#1D1D1F] sm:py-6 sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F]"
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-10 text-sm leading-relaxed text-[#6E6E73] sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
