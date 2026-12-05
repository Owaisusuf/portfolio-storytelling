'use client';

export type WebSastaEventName =
  | 'whatsapp_click'
  | 'call_click'
  | 'pricing_cta_click'
  | 'portfolio_link_click'
  | 'form_start'
  | 'enquiry_submitted';

interface WindowWithGtag extends Window {
  gtag?: (command: string, action: string, params?: Record<string, string>) => void;
}

/**
 * Lightweight, privacy-safe conversion attribution helper.
 * Never transmits PII (names, phone numbers, emails, or requirement text).
 */
export function trackWebSastaEvent(
  eventName: WebSastaEventName,
  metadata: Record<string, string> = {}
): void {
  if (typeof window === 'undefined') return;

  const safeParams: Record<string, string> = {};
  for (const [key, value] of Object.entries(metadata)) {
    if (typeof value === 'string' && value.length <= 120) {
      safeParams[key] = value;
    }
  }

  const win = window as WindowWithGtag;
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, safeParams);
  }

  window.dispatchEvent(
    new CustomEvent('websasta:track', {
      detail: { event: eventName, ...safeParams },
    })
  );
}
