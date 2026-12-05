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
  buildServiceWhatsAppUrl,
  SERVICE_OPTIONS,
  WEBSISTA_SITE,
  type ServiceOption,
} from '@/lib/websasta/config';
import { isValidPhoneNumber } from '@/lib/websasta/validation';
import { EmailActionButton } from './EmailActionButton';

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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError('');
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/websasta/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          ...utmRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceCode?: string;
        service?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok || !payload.referenceCode) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setFormError(
          payload.error ||
            'Could not submit your enquiry. Please continue on WhatsApp so we can reply right away.'
        );
        return;
      }

      trackWebSastaEvent('enquiry_submitted', {
        service: payload.service || form.service,
        source: utmRef.current.leadSource,
      });

      setSubmitted({
        referenceCode: payload.referenceCode,
        service: payload.service || form.service,
      });
      setForm(INITIAL_FORM);
    } catch {
      setFormError(
        'Network error while submitting your enquiry. Please check your connection or message us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="bg-[#F3F7FD] py-20 text-[#0F1B2D] sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">
            Project &amp; Support Enquiry
          </p>
          <h2
            id="enquiry-heading"
            className="ws-display mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#1D1D1F]"
          >
            Let&apos;s build or fix something together.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#6E6E73]">
            Works from any phone or computer without needing an email app configured.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={buildServiceWhatsAppUrl(form.service)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWebSastaEvent('whatsapp_click', { location: 'enquiry_sidebar' })}
              className="ws-btn ws-focus-light flex items-center justify-between rounded-2xl border border-black/8 bg-white px-5 py-4 text-sm font-semibold text-[#1D1D1F] hover:border-[#25D366]"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-[#16A34A]" aria-hidden="true" />
                Chat directly on WhatsApp
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
            </a>

            <a
              href={WEBSISTA_SITE.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ws-btn ws-focus-light flex items-center justify-between rounded-2xl border border-black/8 bg-white px-5 py-4 text-sm font-semibold text-[#1D1D1F] hover:border-[#E1306C]/50"
            >
              <span className="flex items-center gap-3">
                <Instagram className="h-5 w-5 text-[#E1306C]" aria-hidden="true" />
                Instagram @{WEBSISTA_SITE.social.instagramHandle}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
            </a>

            <a
              href={WEBSISTA_SITE.phoneHref}
              onClick={() => trackWebSastaEvent('call_click', { location: 'enquiry_sidebar' })}
              className="ws-btn ws-focus-light flex items-center justify-between rounded-2xl border border-black/8 bg-white px-5 py-4 text-sm font-semibold text-[#1D1D1F] hover:border-[#0071E3]"
            >
              <span className="flex items-center gap-3 ws-tabular">
                <Phone className="h-5 w-5 text-[#0071E3]" aria-hidden="true" />
                {WEBSISTA_SITE.phoneDisplay}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
            </a>

            <EmailActionButton className="ws-btn ws-focus-light flex w-full items-center justify-between rounded-2xl border border-black/8 bg-white px-5 py-4 text-left text-sm font-semibold text-[#1D1D1F] hover:border-[#0071E3]">
              <span className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#0071E3]" aria-hidden="true" />
                <span>{WEBSISTA_SITE.email}</span>
              </span>
              <span className="text-xs font-medium text-[#0071E3]">Send / Copy</span>
            </EmailActionButton>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-[28px] border border-black/8 bg-white p-6 sm:rounded-[34px] sm:p-10">
            {submitted ? (
              <div role="status" aria-live="polite" className="py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0071E3] text-white">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="ws-display mt-5 text-2xl font-bold text-[#1D1D1F] sm:text-3xl">
                  Thanks for reaching out! Your enquiry has been received.
                </h3>
                <p className="mt-3 text-base text-[#6E6E73]">
                  Reference ID:{' '}
                  <span className="ws-tabular font-semibold text-[#1D1D1F]">
                    {submitted.referenceCode}
                  </span>{' '}
                  &middot; Selected service:{' '}
                  <span className="font-semibold text-[#1D1D1F]">{submitted.service}</span>
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildServiceWhatsAppUrl(submitted.service)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWebSastaEvent('whatsapp_click', { location: 'enquiry_success' })
                    }
                    className="ws-btn ws-focus-light inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0077ED]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Continue on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="ws-btn ws-focus-light cursor-pointer rounded-full border border-black/15 px-5 py-3 text-sm font-semibold text-[#1D1D1F] hover:border-[#0071E3]"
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
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
                  >
                    <p>{formError}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <a
                        href={buildServiceWhatsAppUrl(form.service)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-semibold text-white"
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
                      className="block text-sm font-semibold text-[#1D1D1F]"
                    >
                      Full name <span className="text-red-700">*</span>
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
                      className="ws-focus-light mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] placeholder:text-[#86868B]"
                    />
                    {fieldErrors.fullName && (
                      <p id="err-fullName" className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-business-name"
                      className="block text-sm font-semibold text-[#1D1D1F]"
                    >
                      Business name <span className="text-red-700">*</span>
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
                      className="ws-focus-light mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] placeholder:text-[#86868B]"
                    />
                    {fieldErrors.businessName && (
                      <p id="err-businessName" className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ws-phone" className="block text-sm font-semibold text-[#1D1D1F]">
                      Mobile / WhatsApp number <span className="text-red-700">*</span>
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
                      className="ws-focus-light ws-tabular mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] placeholder:text-[#86868B]"
                    />
                    {fieldErrors.phone && (
                      <p id="err-phone" className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-service"
                      className="block text-sm font-semibold text-[#1D1D1F]"
                    >
                      Required service <span className="text-red-700">*</span>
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
                      className="ws-focus-light mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F]"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ws-email" className="block text-sm font-semibold text-[#1D1D1F]">
                      Email address <span className="font-normal text-[#6E6E73]">(optional)</span>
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
                      className="ws-focus-light mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] placeholder:text-[#86868B]"
                    />
                    {fieldErrors.email && (
                      <p id="err-email" className="mt-1 text-xs font-medium text-red-700">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-budget"
                      className="block text-sm font-semibold text-[#1D1D1F]"
                    >
                      Estimated budget{' '}
                      <span className="font-normal text-[#6E6E73]">(optional)</span>
                    </label>
                    <select
                      id="ws-budget"
                      name="budget"
                      value={form.budget}
                      onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                      className="ws-focus-light mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F]"
                    >
                      <option value="">Select budget range</option>
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ws-website-ig"
                    className="block text-sm font-semibold text-[#1D1D1F]"
                  >
                    Existing website or Instagram URL{' '}
                    <span className="font-normal text-[#6E6E73]">(optional)</span>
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
                    className="ws-focus-light mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] placeholder:text-[#86868B]"
                  />
                  {fieldErrors.websiteOrInstagram && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {fieldErrors.websiteOrInstagram}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ws-requirements"
                    className="block text-sm font-semibold text-[#1D1D1F]"
                  >
                    Project or tech support details{' '}
                    <span className="font-normal text-[#6E6E73]">(optional)</span>
                  </label>
                  <textarea
                    id="ws-requirements"
                    name="requirements"
                    rows={4}
                    maxLength={2000}
                    placeholder="Share what your business offers, pages or features you need, or any tech support issue."
                    value={form.requirements}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, requirements: e.target.value }))
                    }
                    className="ws-focus-light mt-1.5 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F] placeholder:text-[#86868B]"
                  />
                </div>

                <p className="text-xs leading-relaxed text-[#6E6E73]">
                  By submitting this form, you request a project response from WebSasta via phone,
                  WhatsApp or email. We do not send promotional spam. Read our{' '}
                  <Link href="/websasta/privacy" className="font-semibold text-[#0071E3] underline">
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="ws-btn ws-focus-light flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-4 text-sm font-semibold text-white hover:bg-[#0077ED] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                >
                  {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                  {!submitting && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
