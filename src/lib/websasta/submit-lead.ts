import { WEBSISTA_SITE } from '@/lib/websasta/config';

export interface LeadSubmitPayload {
  referenceCode?: string;
  fullName: string;
  businessName: string;
  phone: string;
  service: string;
  email?: string;
  websiteOrInstagram?: string;
  budget?: string;
  requirements?: string;
  companyWebsiteFax?: string;
  leadSource?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  referenceCode?: string;
  service?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

function createClientReferenceCode(): string {
  const now = new Date();
  const yymmdd = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const hex = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .padStart(4, '0')
    .toUpperCase();
  return `WS-${yymmdd}-${hex}`;
}

/**
 * Submits an enquiry through `/api/websasta/leads` (Cloudflare Pages Function).
 * When running a pure static preview server (where `/api/*` returns 404/405),
 * falls back cleanly to HTTPS FormSubmit AJAX delivery to `websasta10@gmail.com`.
 */
export async function submitWebSastaLead(
  payload: LeadSubmitPayload
): Promise<LeadSubmitResult> {
  try {
    const response = await fetch('/api/websasta/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = (await response.json().catch(() => ({}))) as LeadSubmitResult;
      if (data.ok && data.referenceCode) {
        return data;
      }
    }

    if (response.status === 400 || response.status === 409 || response.status === 429) {
      const data = (await response.json().catch(() => ({}))) as LeadSubmitResult;
      return {
        ok: false,
        error:
          data.error ||
          'Please check the highlighted fields and try again.',
        fieldErrors: data.fieldErrors,
      };
    }
  } catch {
    // Static host or unreachable `/api` function; proceed cleanly to HTTPS FormSubmit fallback below
  }

  // Fallback for static previews or when server-side provider fallback returns 5xx
  try {
    const referenceCode = payload.referenceCode?.trim() || createClientReferenceCode();
    const subject = `[WebSasta ${referenceCode}] ${payload.service} — ${payload.businessName}`;
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(WEBSISTA_SITE.email)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          _replyto: payload.email?.trim() || undefined,
          reference: referenceCode,
          name: payload.fullName,
          business: payload.businessName,
          phone: payload.phone,
          email: payload.email || 'Not provided',
          service: payload.service,
          budget: payload.budget || 'Not specified',
          website_or_instagram: payload.websiteOrInstagram || 'Not provided',
          message: payload.requirements || 'Not provided',
          source: payload.leadSource || 'website',
        }),
      }
    );

    const fsData = (await res.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (res.ok && (fsData?.success === true || fsData?.success === 'true')) {
      return {
        ok: true,
        referenceCode,
        service: payload.service,
      };
    }

    const msg = fsData?.message || '';
    if (msg.toLowerCase().includes('activation')) {
      return {
        ok: false,
        error: `One-time inbox verification needed: check ${WEBSISTA_SITE.email} for the FormSubmit "Activate Form" email, or continue directly on WhatsApp below.`,
      };
    }

    return {
      ok: false,
      error:
        msg ||
        'Could not deliver your enquiry automatically. Please continue on WhatsApp so we can assist immediately.',
    };
  } catch {
    return {
      ok: false,
      error:
        'Network error while sending your enquiry. Please check your connection or message us on WhatsApp.',
    };
  }
}
