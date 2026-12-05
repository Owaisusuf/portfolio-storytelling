'use client';

import { useState } from 'react';
import { Instagram, MessageCircle, Phone, Plus, X } from 'lucide-react';
import { trackWebSastaEvent } from '@/lib/websasta/analytics';
import { buildWhatsAppUrl, WEBSISTA_SITE } from '@/lib/websasta/config';

export function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="Quick contact channels"
          className="w-64 rounded-2xl border border-black/10 bg-white p-3.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.22)]"
        >
          <p className="px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0071E3]">
            Connect Directly
          </p>
          <div className="mt-2 space-y-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWebSastaEvent('whatsapp_click', { location: 'toggle_menu' })}
              className="ws-btn flex items-center justify-between rounded-xl bg-[#25D366]/12 px-3.5 py-2.5 text-xs font-bold text-[#1D1D1F] hover:bg-[#25D366]/20"
            >
              <span className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                WhatsApp Chat
              </span>
              <span className="text-[10px] font-semibold text-[#16A34A]">Fastest</span>
            </a>

            <a
              href={WEBSISTA_SITE.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ws-btn flex items-center justify-between rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs font-bold text-[#1D1D1F] hover:bg-black/8"
            >
              <span className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-[#E1306C]" aria-hidden="true" />
                Instagram DM
              </span>
              <span className="text-[11px] font-medium text-[#6E6E73]">
                @{WEBSISTA_SITE.social.instagramHandle}
              </span>
            </a>

            <a
              href={WEBSISTA_SITE.phoneHref}
              onClick={() => trackWebSastaEvent('call_click', { location: 'toggle_menu' })}
              className="ws-btn flex items-center justify-between rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs font-bold text-[#1D1D1F] hover:bg-black/8"
            >
              <span className="flex items-center gap-2.5 ws-tabular">
                <Phone className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
                {WEBSISTA_SITE.phoneDisplay}
              </span>
              <span className="text-[10px] font-medium text-[#6E6E73]">Call</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <a
          href={WEBSISTA_SITE.social.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message WebSasta on Instagram (@websasta)"
          className="ws-btn ws-focus-light inline-flex h-11 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-xs font-semibold text-[#1D1D1F] shadow-lg hover:border-[#E1306C]/50"
        >
          <Instagram className="h-4 w-4 text-[#E1306C]" aria-hidden="true" />
          <span className="hidden sm:inline">@websasta</span>
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with WebSasta on WhatsApp"
          onClick={() => trackWebSastaEvent('whatsapp_click', { location: 'floating_button' })}
          className="ws-btn ws-wa-glow ws-focus-dark inline-flex h-11 items-center gap-2 rounded-full bg-[#1D1D1F] px-4 text-xs font-semibold text-white hover:bg-black sm:px-5 sm:text-sm"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_12px_rgba(37,211,102,0.85)]">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close contact channel menu' : 'Open WhatsApp and Instagram options'}
          className="ws-btn ws-focus-light inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F] shadow-lg hover:border-[#0071E3]"
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
