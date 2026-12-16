'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { trackWebSastaEvent } from '@/lib/websasta/analytics';
import {
  BUDGET_OPTIONS,
  buildEnquiryWhatsAppUrl,
  buildGmailComposeUrl,
  buildMailtoHref,
  buildServiceWhatsAppUrl,
  formatEnquiryWhatsAppMessage,
  SERVICE_OPTIONS,
  WEBSISTA_SITE,
  type ServiceOption,
} from '@/lib/websasta/config';
import { isValidPhoneNumber } from '@/lib/websasta/validation';
import { submitWebSastaLead } from '@/lib/websasta/submit-lead';
import { EmailActionButton } from './EmailActionButton';
import { ScrollReveal } from './ScrollReveal';

interface FormState {
  fullName: string;
  businessName: string;
  phone: string;
  service: ServiceOption;
  email: string;
  websiteOrInstagram: string;
  budget: string;
  requirements: string;
  companyWebsiteFax: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  businessName: '',
  phone: '',
  service: 'Landing Page',
  email: '',
  websiteOrInstagram: '',
  budget: '',
  requirements: '',
  companyWebsiteFax: '',
};

export function LeadForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const utmRef = useRef({
    leadSource: 'website',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmContent: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    referenceCode: string;
    service: string;
    whatsappUrl: string;
    gmailUrl: string;
    mailtoUrl: string;
    mode: 'whatsapp' | 'email';
    emailStatus: 'sending' | 'sent' | 'failed';
    emailError?: string;
  } | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam && (SERVICE_OPTIONS as readonly string[]).includes(serviceParam)) {
      queueMicrotask(() => {
        setForm((prev) => ({ ...prev, service: serviceParam as ServiceOption }));
      });
    }

    const utmSource = params.get('utm_source') || '';
    const utmMedium = params.get('utm_medium') || '';
    const utmCampaign = params.get('utm_campaign') || '';
    const utmContent = params.get('utm_content') || '';

    utmRef.current = {
      leadSource: utmSource ? utmSource.toLowerCase() : 'website',
      utmSource,
      utmMedium,
      utmCampaign,
      utmContent,
    };

    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<{ service?: ServiceOption }>).detail;
      if (detail?.service) {
        setSubmitted(null);
        setForm((prev) => ({ ...prev, service: detail.service! }));
      }
    };

    window.addEventListener('websasta:select-service', onSelectService);
    return () => window.removeEventListener('websasta:select-service', onSelectService);
  }, []);

  function markFormStarted() {
    if (!startedRef.current) {
      startedRef.current = true;
      trackWebSastaEvent('form_start', { service: form.service });
    }
  }

  function validateClient(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (form.businessName.trim().length < 2) {
      errors.businessName = 'Please enter your business name.';
    }
    if (!isValidPhoneNumber(form.phone)) {
      errors.phone = 'Enter a valid mobile or WhatsApp number (e.g. +91 9149691391).';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    return errors;
  }

  function generateReferenceCode(): string {
    const now = new Date();
    const yymmdd = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const randHex = Math.floor(Math.random() * 0xffff)
      .toString(16)
      .padStart(4, '0')
      .toUpperCase();
    return `WS-${yymmdd}-${randHex}`;
  }

  function buildEmailFallbackLinks(referenceCode: string) {
    const subject = `[WebSasta ${referenceCode}] ${form.service} — ${form.businessName.trim()}`;
    const body = formatEnquiryWhatsAppMessage({
      referenceCode,
      fullName: form.fullName,
      businessName: form.businessName,
      phone: form.phone,
      service: form.service,
      budget: form.budget,
      email: form.email,
      websiteOrInstagram: form.websiteOrInstagram,
      requirements: form.requirements,
    });
    return {
      gmailUrl: buildGmailComposeUrl(subject, body),
      mailtoUrl: buildMailtoHref(subject, body),
    };
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError('');
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    if (form.companyWebsiteFax.trim().length > 0) {
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const referenceCode = generateReferenceCode();
    const snapshot = { ...form };
    const { gmailUrl, mailtoUrl } = buildEmailFallbackLinks(referenceCode);

    const whatsappUrl = buildEnquiryWhatsAppUrl({
      referenceCode,
      fullName: snapshot.fullName,
      businessName: snapshot.businessName,
      phone: snapshot.phone,
      service: snapshot.service,
      budget: snapshot.budget,
      email: snapshot.email,
      websiteOrInstagram: snapshot.websiteOrInstagram,
      requirements: snapshot.requirements,
    });

    // Open WhatsApp synchronously on click so browsers never block it as a delayed popup
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    trackWebSastaEvent('enquiry_submitted', {
      service: snapshot.service,
      source: utmRef.current.leadSource,
    });

    setSubmitted({
      referenceCode,
      service: snapshot.service,
      whatsappUrl,
      gmailUrl,
      mailtoUrl,
      mode: 'whatsapp',
      emailStatus: 'sending',
    });
    setForm(INITIAL_FORM);
    setSubmitting(false);

    void submitWebSastaLead({
      ...snapshot,
      referenceCode,
      ...utmRef.current,
    }).then((result) => {
      setSubmitted((prev) =>
        prev && prev.referenceCode === referenceCode
          ? {
              ...prev,
              emailStatus: result.ok ? 'sent' : 'failed',
              emailError: result.ok ? undefined : result.error,
            }
          : prev
      );
    });
  }

  async function handleEmailOnlySubmit() {
    if (submitting) return;

    setFormError('');
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    if (form.companyWebsiteFax.trim().length > 0) {
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const referenceCode = generateReferenceCode();
    const snapshot = { ...form };
    const { gmailUrl, mailtoUrl } = buildEmailFallbackLinks(referenceCode);
    const whatsappUrl = buildEnquiryWhatsAppUrl({
      referenceCode,
      fullName: snapshot.fullName,
      businessName: snapshot.businessName,
      phone: snapshot.phone,
      service: snapshot.service,
      budget: snapshot.budget,
      email: snapshot.email,
      websiteOrInstagram: snapshot.websiteOrInstagram,
      requirements: snapshot.requirements,
    });

    try {
      const result = await submitWebSastaLead({
        ...snapshot,
        referenceCode,
        ...utmRef.current,
      });

      if (!result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setFormError(
          result.error ||
            'Could not send email automatically right now. Use Gmail, Mail App, or WhatsApp below.'
        );
        return;
      }

      trackWebSastaEvent('enquiry_submitted', {
        service: snapshot.service,
        source: utmRef.current.leadSource,
      });

      setSubmitted({
        referenceCode: result.referenceCode || referenceCode,
        service: snapshot.service,
        whatsappUrl,
        gmailUrl,
        mailtoUrl,
        mode: 'email',
        emailStatus: 'sent',
      });
      setForm(INITIAL_FORM);
    } finally {
      setSubmitting(false);
    }
  }

  const inputClassName =
    'ws-focus mt-2 w-full rounded-xl border border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] px-4 py-3 text-sm text-[var(--ws-ink-strong)] placeholder:text-[var(--ws-subtle)]';

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="border-b border-[var(--ws-border)] bg-[var(--ws-bg)] py-14 text-[var(--ws-ink)] sm:py-16"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Studio Contact Info */}
        <div className="min-w-0 lg:col-span-5">
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
            05 &middot; Project Brief
          </p>
          <h2
            id="enquiry-heading"
            className="ws-display mt-3 text-[36px] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--ws-ink-strong)] sm:text-[50px]"
          >
            <ScrollReveal variant="word-mask">Start your project.</ScrollReveal>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ws-muted)] sm:text-base">
            Fill in your details below — opens directly in WhatsApp with your project summary
            prefilled so we can reply fast on any device.
          </p>

          <div className="mt-8 border-t border-[var(--ws-border)]">
            <a
              href={buildServiceWhatsAppUrl(form.service)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWebSastaEvent('whatsapp_click', { location: 'enquiry_sidebar' })}
              className="ws-focus flex items-center justify-between border-b border-[var(--ws-border)] py-4 text-sm font-medium text-[var(--ws-ink-strong)] transition-colors hover:text-[var(--ws-accent)]"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                Chat on WhatsApp
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={WEBSISTA_SITE.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ws-focus flex items-center justify-between border-b border-[var(--ws-border)] py-4 text-sm font-medium text-[var(--ws-ink-strong)] transition-colors hover:text-[var(--ws-accent)]"
            >
              <span className="flex items-center gap-3">
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Instagram @{WEBSISTA_SITE.social.instagramHandle}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={WEBSISTA_SITE.phoneHref}
              onClick={() => trackWebSastaEvent('call_click', { location: 'enquiry_sidebar' })}
              className="ws-focus flex items-center justify-between border-b border-[var(--ws-border)] py-4 text-sm font-medium text-[var(--ws-ink-strong)] transition-colors hover:text-[var(--ws-accent)]"
            >
              <span className="flex items-center gap-3 ws-tabular">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {WEBSISTA_SITE.phoneDisplay}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <EmailActionButton className="ws-focus flex w-full items-center justify-between border-b border-[var(--ws-border)] py-4 text-left text-sm font-medium text-[var(--ws-ink-strong)] transition-colors hover:text-[var(--ws-accent)]">
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{WEBSISTA_SITE.email}</span>
              </span>
              <span className="text-xs uppercase tracking-[0.14em] text-[var(--ws-subtle)]">
                Send / Copy
              </span>
            </EmailActionButton>
          </div>
        </div>

        {/* Right Architectural Form */}
        <ScrollReveal variant="up" delayMs={70} className="min-w-0 lg:col-span-7">
          <div className="rounded-2xl border border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] p-5 sm:p-7">
            {submitted ? (
              <div role="status" aria-live="polite" className="py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ws-ink-strong)] text-[var(--ws-bg)]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="ws-display mt-5 text-2xl font-semibold text-[var(--ws-ink-strong)] sm:text-3xl">
                  {submitted.mode === 'email'
                    ? `Enquiry emailed to ${WEBSISTA_SITE.email}.`
                    : 'Ready — opening WhatsApp with your details.'}
                </h3>
                <p className="mt-3 text-sm text-[var(--ws-muted)] sm:text-base">
                  Reference ID:{' '}
                  <span className="ws-tabular font-semibold text-[var(--ws-ink-strong)]">
                    {submitted.referenceCode}
                  </span>{' '}
                  &middot; Service:{' '}
                  <span className="font-semibold text-[var(--ws-ink-strong)]">
                    {submitted.service}
                  </span>
                </p>
                <p className="mt-2 text-xs text-[var(--ws-subtle)]">
                  {submitted.emailStatus === 'sending' &&
                    `Sending an email copy to ${WEBSISTA_SITE.email}...`}
                  {submitted.emailStatus === 'sent' &&
                    `Email notification delivered to ${WEBSISTA_SITE.email}.`}
                  {submitted.emailStatus === 'failed' && (
                    <>
                      {submitted.emailError || 'Automatic email copy could not be sent.'}{' '}
                      <a
                        href={submitted.gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--ws-ink-strong)] underline"
                      >
                        Send via Gmail
                      </a>{' '}
                      or{' '}
                      <a
                        href={submitted.mailtoUrl}
                        className="text-[var(--ws-ink-strong)] underline"
                      >
                        Mail App
                      </a>
                      .
                    </>
                  )}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWebSastaEvent('whatsapp_click', { location: 'enquiry_success' })
                    }
                    className="ws-focus inline-flex items-center gap-2 rounded-full bg-[var(--ws-pill-bg)] px-6 py-3 text-sm font-semibold text-[var(--ws-pill-ink)] hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    Open WhatsApp Chat
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="ws-focus cursor-pointer rounded-full border border-[var(--ws-border-strong)] px-5 py-3 text-sm font-medium text-[var(--ws-ink-strong)] hover:bg-[var(--ws-surface-hover)]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="ws-company-fax">Company Fax</label>
                  <input
                    id="ws-company-fax"
                    name="companyWebsiteFax"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyWebsiteFax}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, companyWebsiteFax: e.target.value }))
                    }
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    <p>{formError}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a
                        href={buildGmailComposeUrl(
                          `WebSasta Enquiry: ${form.service}`,
                          formatEnquiryWhatsAppMessage({
                            fullName: form.fullName || 'Client',
                            businessName: form.businessName || 'Business',
                            phone: form.phone || '-',
                            service: form.service,
                            budget: form.budget,
                            email: form.email,
                            websiteOrInstagram: form.websiteOrInstagram,
                            requirements: form.requirements,
                          })
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#D0FF00] px-4 py-1.5 text-xs font-semibold text-[#080F1D]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Send via Gmail
                      </a>
                      <a
                        href={buildServiceWhatsAppUrl(form.service)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#111]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Continue on WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ws-full-name"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                    >
                      Full name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="ws-full-name"
                      name="fullName"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder="e.g. Tariq Ahmad"
                      value={form.fullName}
                      onFocus={markFormStarted}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'err-fullName' : undefined}
                      className={inputClassName}
                    />
                    {fieldErrors.fullName && (
                      <p id="err-fullName" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-business-name"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                    >
                      Business name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="ws-business-name"
                      name="businessName"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="organization"
                      placeholder="e.g. Chinar Travels"
                      value={form.businessName}
                      onFocus={markFormStarted}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, businessName: e.target.value }))
                      }
                      aria-invalid={Boolean(fieldErrors.businessName)}
                      aria-describedby={fieldErrors.businessName ? 'err-businessName' : undefined}
                      className={inputClassName}
                    />
                    {fieldErrors.businessName && (
                      <p id="err-businessName" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ws-phone"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                    >
                      Mobile / WhatsApp <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="ws-phone"
                      name="phone"
                      type="tel"
                      required
                      maxLength={24}
                      autoComplete="tel"
                      placeholder="e.g. +91 9876543210"
                      value={form.phone}
                      onFocus={markFormStarted}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'err-phone' : undefined}
                      className={`${inputClassName} ws-tabular`}
                    />
                    {fieldErrors.phone && (
                      <p id="err-phone" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-service"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                    >
                      Required service <span className="text-red-400">*</span>
                    </label>
                    <select
                      id="ws-service"
                      name="service"
                      required
                      value={form.service}
                      onFocus={markFormStarted}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          service: e.target.value as ServiceOption,
                        }))
                      }
                      className={`${inputClassName} bg-[var(--ws-surface)]`}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[var(--ws-surface)] text-[var(--ws-ink-strong)]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ws-email"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                    >
                      Email address <span className="lowercase text-[var(--ws-subtle)]">(optional)</span>
                    </label>
                    <input
                      id="ws-email"
                      name="email"
                      type="email"
                      maxLength={160}
                      autoComplete="email"
                      placeholder="you@business.com"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                      className={inputClassName}
                    />
                    {fieldErrors.email && (
                      <p id="err-email" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-budget"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                    >
                      Estimated budget{' '}
                      <span className="lowercase text-[var(--ws-subtle)]">(optional)</span>
                    </label>
                    <select
                      id="ws-budget"
                      name="budget"
                      value={form.budget}
                      onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                      className={`${inputClassName} bg-[var(--ws-surface)]`}
                    >
                      <option
                        value=""
                        className="bg-[var(--ws-surface)] text-[var(--ws-ink-strong)]"
                      >
                        Select budget range
                      </option>
                      {BUDGET_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[var(--ws-surface)] text-[var(--ws-ink-strong)]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ws-website-ig"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                  >
                    Website or Instagram URL{' '}
                    <span className="lowercase text-[var(--ws-subtle)]">(optional)</span>
                  </label>
                  <input
                    id="ws-website-ig"
                    name="websiteOrInstagram"
                    type="text"
                    maxLength={250}
                    placeholder="https://yourbusiness.in or @yourhandle"
                    value={form.websiteOrInstagram}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, websiteOrInstagram: e.target.value }))
                    }
                    aria-invalid={Boolean(fieldErrors.websiteOrInstagram)}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="ws-requirements"
                    className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-muted)]"
                  >
                    Project or support details{' '}
                    <span className="lowercase text-[var(--ws-subtle)]">(optional)</span>
                  </label>
                  <textarea
                    id="ws-requirements"
                    name="requirements"
                    rows={4}
                    maxLength={2000}
                    placeholder="Share your business type, pages or features needed, or any technical issue."
                    value={form.requirements}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, requirements: e.target.value }))
                    }
                    className={inputClassName}
                  />
                </div>

                <p className="text-xs leading-relaxed text-[var(--ws-subtle)]">
                  By submitting this form, you request a project response from WebSasta via phone,
                  WhatsApp or email. Read our{' '}
                  <Link
                    href="/websasta/privacy"
                    prefetch={false}
                    className="text-[var(--ws-ink-strong)] underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="ws-focus flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--ws-pill-bg)] px-7 py-4 text-sm font-semibold text-[var(--ws-pill-ink)] transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#080F1D] text-[#D0FF00]">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      {submitting ? 'Submitting...' : 'Send via WhatsApp'}
                    </span>
                    {!submitting && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  </button>

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleEmailOnlySubmit}
                    className="ws-focus flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--ws-border-strong)] px-6 py-4 text-sm font-semibold text-[var(--ws-ink-strong)] transition-colors hover:bg-[var(--ws-surface-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Mail className="h-4 w-4 text-[#D0FF00]" aria-hidden="true" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
