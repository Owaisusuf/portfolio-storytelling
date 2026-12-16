'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, ExternalLink, Mail, MessageCircle, Send, X } from 'lucide-react';
import {
  buildGmailComposeUrl,
  buildMailtoHref,
  buildWhatsAppUrl,
  WEBSISTA_SITE,
} from '@/lib/websasta/config';
import { submitWebSastaLead } from '@/lib/websasta/submit-lead';
import { isValidPhoneNumber } from '@/lib/websasta/validation';

interface EmailActionButtonProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Cross-device universal email modal & clipboard copy button.
 * Works reliably across Android, iOS, Instagram in-app browsers, and desktop.
 */
export function EmailActionButton({ className = '', children }: EmailActionButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [sentRef, setSentRef] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const draftSubject = name.trim()
    ? `WebSasta Enquiry from ${name.trim()}`
    : 'WebSasta Project Enquiry';
  const draftBody = [
    name.trim() ? `Name: ${name.trim()}` : '',
    phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : '',
    replyEmail.trim() ? `Reply Email: ${replyEmail.trim()}` : '',
    message.trim() ? `\nMessage:\n${message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const gmailUrl = buildGmailComposeUrl(draftSubject, draftBody || undefined);
  const mailtoUrl = buildMailtoHref(draftSubject, draftBody || undefined);
  const whatsappFallbackUrl = buildWhatsAppUrl(
    draftBody ? `Hi WebSasta!\n\n${draftBody}` : undefined
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(WEBSISTA_SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
      return;
    } catch {
      // Fallback for restricted or older in-app browsers
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = WEBSISTA_SITE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      setCopied(false);
    }
  }

  async function handleSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = replyEmail.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!isValidPhoneNumber(trimmedPhone)) {
      setError('Please enter a valid mobile or WhatsApp number (e.g. +91 9149691391).');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid reply email address.');
      return;
    }
    if (trimmedMsg.length < 2) {
      setError('Please enter your message.');
      return;
    }

    setError('');
    setSending(true);

    try {
      const data = await submitWebSastaLead({
        fullName: trimmedName,
        businessName: trimmedName,
        phone: trimmedPhone,
        service: 'Other / Not Sure',
        email: trimmedEmail,
        requirements: trimmedMsg,
        leadSource: 'quick-email-modal',
      });
      if (!data.ok || !data.referenceCode) {
        const firstFieldError = data.fieldErrors
          ? Object.values(data.fieldErrors).find(Boolean)
          : undefined;
        setError(firstFieldError || data.error || 'Could not send message right now.');
        return;
      }
      setSentRef(data.referenceCode);
      setName('');
      setPhone('');
      setReplyEmail('');
      setMessage('');
    } finally {
      setSending(false);
    }
  }

  const modalContent =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ws-quick-email-title"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#080F1D]/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#AAB4C2]/20 bg-[#111C2D] p-6 text-[#FFFFFF] shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D0FF00]">
                    Direct Email
                  </p>
                  <h3
                    id="ws-quick-email-title"
                    className="ws-display mt-1 text-xl font-semibold text-[#FFFFFF]"
                  >
                    Message {WEBSISTA_SITE.email}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close email dialog"
                  className="ws-focus inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#AAB4C2]/25 text-[#FFFFFF] hover:border-[#D0FF00] hover:bg-[#D0FF00] hover:text-[#080F1D]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="ws-focus inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy {WEBSISTA_SITE.email}
                    </>
                  )}
                </button>

                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ws-focus inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-white/85 hover:border-[#D0FF00] hover:text-[#D0FF00]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Open in Gmail
                </a>

                <a
                  href={mailtoUrl}
                  className="ws-focus inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-white/85 hover:border-white/40 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Mail App
                </a>
              </div>

              {sentRef ? (
                <div className="mt-5 rounded-xl border border-white/15 bg-white/5 p-5 text-sm">
                  <p className="font-semibold text-white">
                    Message delivered to {WEBSISTA_SITE.email}.
                  </p>
                  <p className="mt-1 text-white/70">
                    Reference: <span className="ws-tabular font-semibold">{sentRef}</span>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSend} noValidate className="mt-5 space-y-3.5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-200"
                    >
                      <p>{error}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <a
                          href={gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#080F1D]"
                        >
                          <Mail className="h-3 w-3" aria-hidden="true" />
                          Send via Gmail
                        </a>
                        <a
                          href={whatsappFallbackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#D0FF00] px-3 py-1 text-[11px] font-semibold text-[#080F1D]"
                        >
                          <MessageCircle className="h-3 w-3" aria-hidden="true" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="qe-name" className="block text-xs font-medium text-white/80">
                      Your Name *
                    </label>
                    <input
                      id="qe-name"
                      required
                      minLength={2}
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="ws-focus mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="qe-phone" className="block text-xs font-medium text-white/80">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="qe-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="ws-focus ws-tabular mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="qe-email" className="block text-xs font-medium text-white/80">
                        Your Email (for reply)
                      </label>
                      <input
                        id="qe-email"
                        type="email"
                        value={replyEmail}
                        onChange={(e) => setReplyEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="ws-focus mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="qe-msg" className="block text-xs font-medium text-white/80">
                      Message *
                    </label>
                    <textarea
                      id="qe-msg"
                      required
                      rows={3}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you?"
                      className="ws-focus mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="ws-focus flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D0FF00] px-5 py-3 text-sm font-bold text-[#080F1D] transition-all hover:brightness-95 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {sending ? 'Sending...' : `Send to ${WEBSISTA_SITE.email}`}
                  </button>
                </form>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSentRef('');
          setError('');
          setOpen(true);
        }}
        className={`cursor-pointer ${className}`}
      >
        {children || WEBSISTA_SITE.email}
      </button>
      {modalContent}
    </>
  );
}

export function EmailIconBadge() {
  return <Mail className="h-4 w-4" aria-hidden="true" />;
}
