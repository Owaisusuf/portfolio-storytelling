'use client';

import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { trackWebSastaEvent } from '@/lib/websasta/analytics';
import { buildWhatsAppUrl } from '@/lib/websasta/config';

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-gradient-to-br from-[#1668E3] to-[#0B223F] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#BFDBFE]">
              Ready to Launch
            </p>
            <h2
              id="final-cta-heading"
              className="ws-display mt-3 text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white"
            >
              Your business deserves
              <br />
              a better online presence.
            </h2>
            <p className="mt-4 text-lg font-medium text-white/90">
              Start small. Look professional. Grow online.
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <a
              href="#enquiry"
              className="ws-btn ws-focus-dark inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0B223F] hover:bg-[#EAF2FD] sm:text-base lg:w-full lg:max-w-[260px]"
            >
              Let&apos;s Get Started
              <ArrowUpRight className="h-4 w-4 text-[#1668E3]" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWebSastaEvent('whatsapp_click', { location: 'final_cta' })}
              className="ws-btn ws-focus-dark inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-7 py-3.5 text-sm font-semibold text-white hover:border-white/50 hover:bg-white/5 sm:text-base lg:w-full lg:max-w-[260px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
