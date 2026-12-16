import { checkRateLimit } from '../../../src/lib/websasta/rate-limit';
import { normalizePhoneNumber, publicLeadSchema } from '../../../src/lib/websasta/validation';

interface CfPagesEnv {
  WEBSISTA_NOTIFICATION_EMAIL?: string;
  RESEND_API_KEY?: string;
  WEBSISTA_EMAIL_FROM?: string;
  WEB3FORMS_ACCESS_KEY?: string;
}

interface CfPagesContext {
  request: Request;
  env: CfPagesEnv;
}

interface EnquiryRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  businessName: string;
  phone: string;
  normalizedPhone: string;
  email: string;
  requiredService: string;
  websiteOrInstagram: string;
  budget: string;
  requirements: string;
  leadSource: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  createdAt: string;
}

interface EmailSendResult {
  status: 'sent' | 'failed';
  provider: 'resend' | 'web3forms' | 'formsubmit' | 'none';
  errorMessage?: string;
}

const recentSubmissions = new Map<string, { createdAt: number; referenceCode: string }>();
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

function jsonResponse(body: unknown, status: number, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function generateReferenceCode(): string {
  const now = new Date();
  const yymmdd = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const bytes = new Uint8Array(2);
  globalThis.crypto.getRandomValues(bytes);
  const rand = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `WS-${yymmdd}-${rand}`;
}

function checkDuplicateSubmission(
  phone: string,
  requiredService: string
): { duplicate: boolean; referenceCode?: string } {
  const now = Date.now();
  for (const [key, item] of recentSubmissions.entries()) {
    if (now - item.createdAt > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }

  const normalized = normalizePhoneNumber(phone);
  const key = `${normalized}:${requiredService.toLowerCase()}`;
  const existing = recentSubmissions.get(key);
  if (existing && now - existing.createdAt <= DUPLICATE_WINDOW_MS) {
    return { duplicate: true, referenceCode: existing.referenceCode };
  }
  return { duplicate: false };
}

function recordSubmission(enquiry: EnquiryRecord): void {
  const key = `${enquiry.normalizedPhone}:${enquiry.requiredService.toLowerCase()}`;
  recentSubmissions.set(key, {
    createdAt: Date.now(),
    referenceCode: enquiry.referenceCode,
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildEmailContent(lead: EnquiryRecord): {
  subject: string;
  text: string;
  html: string;
} {
  const subject = `[WebSasta ${lead.referenceCode}] ${lead.requiredService} — ${lead.businessName}`;
  const lines = [
    `New Enquiry Received (${lead.referenceCode})`,
    '',
    `Customer Name: ${lead.fullName}`,
    `Business Name: ${lead.businessName}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Email: ${lead.email || 'Not provided'}`,
    `Required Service: ${lead.requiredService}`,
    `Estimated Budget: ${lead.budget || 'Not specified'}`,
    `Website / Instagram: ${lead.websiteOrInstagram || 'Not provided'}`,
    `Requirements: ${lead.requirements || 'Not provided'}`,
    '',
    `Lead Source: ${lead.leadSource}`,
    `UTM: source=${lead.utmSource || '-'}, medium=${lead.utmMedium || '-'}, campaign=${lead.utmCampaign || '-'}, content=${lead.utmContent || '-'}`,
    `Submitted At: ${lead.createdAt}`,
  ];

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#F5F5F7;color:#1D1D1F;padding:24px;border-radius:16px;">
      <p style="margin:0 0 8px;color:#0071E3;font-weight:700;font-size:12px;letter-spacing:0.12em;">WEBSISTA ENQUIRY</p>
      <h2 style="margin:0 0 16px;font-size:20px;">${escapeHtml(lead.businessName)} — ${escapeHtml(lead.requiredService)}</h2>
      <table style="width:100%;border-collapse:collapse;background:#FFFFFF;border-radius:12px;overflow:hidden;">
        <tbody>
          <tr><td style="padding:10px 14px;color:#6E6E73;width:165px;">Reference</td><td style="padding:10px 14px;font-weight:600;">${escapeHtml(lead.referenceCode)}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;">Customer Name</td><td style="padding:10px 14px;">${escapeHtml(lead.fullName)}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;">Business Name</td><td style="padding:10px 14px;">${escapeHtml(lead.businessName)}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;">Phone / WhatsApp</td><td style="padding:10px 14px;">${escapeHtml(lead.phone)}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;">Email</td><td style="padding:10px 14px;">${escapeHtml(lead.email || 'Not provided')}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;">Required Service</td><td style="padding:10px 14px;">${escapeHtml(lead.requiredService)}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;">Budget</td><td style="padding:10px 14px;">${escapeHtml(lead.budget || 'Not specified')}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;">Website / Instagram</td><td style="padding:10px 14px;">${escapeHtml(lead.websiteOrInstagram || 'Not provided')}</td></tr>
          <tr><td style="padding:10px 14px;color:#6E6E73;vertical-align:top;">Requirements</td><td style="padding:10px 14px;white-space:pre-wrap;">${escapeHtml(lead.requirements || 'Not provided')}</td></tr>
        </tbody>
      </table>
      <p style="margin:16px 0 0;color:#6E6E73;font-size:12px;">
        Source: ${escapeHtml(lead.leadSource)} | UTM: ${escapeHtml(lead.utmSource || '-')} / ${escapeHtml(lead.utmMedium || '-')} / ${escapeHtml(lead.utmCampaign || '-')}
      </p>
    </div>
  `;

  return { subject, text: lines.join('\n'), html };
}

async function sendNotificationEmail(lead: EnquiryRecord, env: CfPagesEnv): Promise<EmailSendResult> {
  const recipient = env.WEBSISTA_NOTIFICATION_EMAIL?.trim() || 'websasta10@gmail.com';
  const { subject, text, html } = buildEmailContent(lead);

  // 1. Resend HTTPS API
  const resendKey = env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const from = env.WEBSISTA_EMAIL_FROM?.trim() || 'WebSasta <onboarding@resend.dev>';
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [recipient],
          reply_to: lead.email || undefined,
          subject,
          text,
          html,
        }),
      });
      if (response.ok) {
        return { status: 'sent', provider: 'resend' };
      }
    } catch {
      // Fall through to next provider
    }
  }

  // 2. Web3Forms HTTPS API
  const web3formsKey = env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3formsKey) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject,
          from_name: lead.fullName,
          email: lead.email || recipient,
          replyto: lead.email || undefined,
          message: text,
        }),
      });
      if (response.ok) {
        return { status: 'sent', provider: 'web3forms' };
      }
    } catch {
      // Fall through to zero-config fallback
    }
  }

  // 3. Zero-config FormSubmit AJAX fallback
  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: 'https://owaisism.in',
          Referer: 'https://owaisism.in/',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          _replyto: lead.email || undefined,
          reference: lead.referenceCode,
          name: lead.fullName,
          business: lead.businessName,
          phone: lead.phone,
          email: lead.email || 'Not provided',
          service: lead.requiredService,
          budget: lead.budget || 'Not specified',
          website_or_instagram: lead.websiteOrInstagram || 'Not provided',
          message: lead.requirements || 'Not provided',
          source: lead.leadSource,
        }),
      }
    );

    const fsData = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (response.ok && (fsData?.success === true || fsData?.success === 'true')) {
      return { status: 'sent', provider: 'formsubmit' };
    }

    return {
      status: 'failed',
      provider: 'formsubmit',
      errorMessage:
        fsData?.message ||
        `FormSubmit HTTP ${response.status}`,
    };
  } catch (err) {
    return {
      status: 'failed',
      provider: 'none',
      errorMessage: err instanceof Error ? err.message : 'Email delivery error',
    };
  }
}

export async function onRequestPost(context: CfPagesContext): Promise<Response> {
  try {
    const { request, env } = context;
    const ip = getClientIp(request);
    const limitResult = checkRateLimit(`lead:${ip}`, 6, 10 * 60 * 1000);
    if (!limitResult.allowed) {
      return jsonResponse(
        {
          error:
            'Too many enquiries sent from this connection. Please wait a few minutes or message us on WhatsApp.',
        },
        429,
        { 'Retry-After': String(limitResult.retryAfterSeconds) }
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== 'object') {
      return jsonResponse({ error: 'Invalid request payload.' }, 400);
    }

    const parsed = publicLeadSchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return jsonResponse(
        { error: 'Please check the highlighted fields.', fieldErrors },
        400
      );
    }

    const data = parsed.data;

    if (data.companyWebsiteFax.trim().length > 0) {
      return jsonResponse({ error: 'Submission could not be processed.' }, 400);
    }

    const dup = checkDuplicateSubmission(data.phone, data.service);
    if (dup.duplicate) {
      return jsonResponse(
        {
          error: `We already received your ${data.service} enquiry (Ref: ${dup.referenceCode}). You can also continue directly on WhatsApp.`,
          duplicate: true,
          referenceCode: dup.referenceCode,
        },
        409
      );
    }

    const validClientRef = /^WS-\d{6}-[A-F0-9]{4}$/i.test(data.referenceCode)
      ? data.referenceCode.toUpperCase()
      : '';

    const enquiry: EnquiryRecord = {
      id: globalThis.crypto.randomUUID(),
      referenceCode: validClientRef || generateReferenceCode(),
      fullName: data.fullName,
      businessName: data.businessName,
      phone: data.phone,
      normalizedPhone: normalizePhoneNumber(data.phone),
      email: data.email,
      requiredService: data.service,
      websiteOrInstagram: data.websiteOrInstagram,
      budget: data.budget,
      requirements: data.requirements,
      leadSource: data.leadSource || 'website',
      utmSource: data.utmSource,
      utmMedium: data.utmMedium,
      utmCampaign: data.utmCampaign,
      utmContent: data.utmContent,
      createdAt: new Date().toISOString(),
    };

    const emailResult = await sendNotificationEmail(enquiry, env);
    if (emailResult.status !== 'sent') {
      const needsActivation = emailResult.errorMessage?.toLowerCase().includes('activation');
      return jsonResponse(
        {
          error: needsActivation
            ? 'Email form awaits one-time inbox activation on websasta10@gmail.com (click "Activate Form" in the FormSubmit email), or tap "Continue on WhatsApp" below.'
            : 'Could not deliver your email enquiry automatically right now. Please tap "Continue on WhatsApp" below so we can assist immediately.',
          emailStatus: emailResult.status,
        },
        502
      );
    }

    recordSubmission(enquiry);

    return jsonResponse(
      {
        ok: true,
        referenceCode: enquiry.referenceCode,
        service: enquiry.requiredService,
        provider: emailResult.provider,
      },
      201
    );
  } catch {
    return jsonResponse(
      {
        error: 'Unable to send your enquiry right now. Please message us on WhatsApp.',
      },
      500
    );
  }
}
