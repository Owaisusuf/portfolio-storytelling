import nodemailer from 'nodemailer';
import type { EnquiryRecord } from './db';

export interface EmailSendResult {
  status: 'sent' | 'skipped' | 'failed';
  provider: 'resend' | 'smtp' | 'web3forms' | 'formsubmit' | 'none';
  errorMessage?: string;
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

/**
 * Universal server-side email delivery to websasta10@gmail.com.
 * Works across all devices & browsers because submission happens via HTTPS fetch,
 * not client-side mailto:. Priority order:
 * 1. Resend API (RESEND_API_KEY)
 * 2. Gmail / Custom SMTP (SMTP_USER + SMTP_PASS)
 * 3. Web3Forms (WEB3FORMS_ACCESS_KEY)
 * 4. FormSubmit AJAX fallback (websasta10@gmail.com)
 */
export async function sendLeadNotificationEmail(lead: EnquiryRecord): Promise<EmailSendResult> {
  const recipient = process.env.WEBSISTA_NOTIFICATION_EMAIL?.trim() || 'websasta10@gmail.com';
  const { subject, text, html } = buildEmailContent(lead);

  // 1. Resend
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const from = process.env.WEBSISTA_EMAIL_FROM?.trim() || 'WebSasta <onboarding@resend.dev>';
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
      const errText = await response.text().catch(() => '');
      return {
        status: 'failed',
        provider: 'resend',
        errorMessage: `Resend HTTP ${response.status}: ${errText.slice(0, 180)}`,
      };
    } catch (err) {
      return {
        status: 'failed',
        provider: 'resend',
        errorMessage: err instanceof Error ? err.message : 'Resend error',
      };
    }
  }

  // 2. Gmail / SMTP (supports port 465 SSL and 587 STARTTLS)
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    try {
      const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
      const rawPort = Number(process.env.SMTP_PORT || '465');
      const port = Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
      });

      await transporter.sendMail({
        from: process.env.WEBSISTA_EMAIL_FROM?.trim() || `WebSasta <${smtpUser}>`,
        to: recipient,
        replyTo: lead.email || undefined,
        subject,
        text,
        html,
      });
      return { status: 'sent', provider: 'smtp' };
    } catch (err) {
      return {
        status: 'failed',
        provider: 'smtp',
        errorMessage: err instanceof Error ? err.message : 'SMTP error',
      };
    }
  }

  // 3. Web3Forms free API (if configured)
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3formsKey) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject,
          from_name: lead.fullName,
          replyto: lead.email || recipient,
          message: text,
        }),
      });
      if (response.ok) {
        return { status: 'sent', provider: 'web3forms' };
      }
      return { status: 'failed', provider: 'web3forms', errorMessage: `HTTP ${response.status}` };
    } catch (err) {
      return {
        status: 'failed',
        provider: 'web3forms',
        errorMessage: err instanceof Error ? err.message : 'Web3Forms error',
      };
    }
  }

  // 4. Zero-config FormSubmit fallback (delivers to recipient once verified via 1-time link)
  if (process.env.WEBSISTA_DISABLE_FORMSUBMIT !== 'true') {
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Referer: 'https://owaisism.in/websasta',
          },
          body: JSON.stringify({
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            reference: lead.referenceCode,
            name: lead.fullName,
            business: lead.businessName,
            phone: lead.phone,
            email: lead.email || 'Not provided',
            service: lead.requiredService,
            budget: lead.budget || 'Not specified',
            website_or_instagram: lead.websiteOrInstagram || 'Not provided',
            requirements: lead.requirements || 'Not provided',
          }),
        }
      );
      if (response.ok) {
        return { status: 'sent', provider: 'formsubmit' };
      }
      const errText = await response.text().catch(() => '');
      return {
        status: 'failed',
        provider: 'formsubmit',
        errorMessage: `FormSubmit HTTP ${response.status}: ${errText.slice(0, 140)}`,
      };
    } catch (err) {
      return {
        status: 'failed',
        provider: 'formsubmit',
        errorMessage: err instanceof Error ? err.message : 'FormSubmit network error',
      };
    }
  }

  return {
    status: 'skipped',
    provider: 'none',
    errorMessage: 'No email provider configured.',
  };
}
