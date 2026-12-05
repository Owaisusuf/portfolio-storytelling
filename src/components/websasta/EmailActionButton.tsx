'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Send, X } from 'lucide-react';
import { WEBSISTA_SITE } from '@/lib/websasta/config';

interface EmailActionButtonProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Works reliably on every device & browser (Android, iOS, Instagram in-app, desktop)
 * without relying solely on client-side mailto: handlers.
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

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(WEBSISTA_SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError('');
    setSending(true);

    try {
      const res = await fetch('/api/websasta/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name.trim(),
          businessName: name.trim(),
          phone: phone.trim(),
          service: 'Other / Not Sure',
          email: replyEmail.trim(),
          requirements: message.trim(),
          leadSource: 'quick-email-modal',
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.referenceCode) {
        setError(data.error || 'Could not send message right now.');
        return;
      }
      setSentRef(data.referenceCode);
      setName('');
      setPhone('');
      setReplyEmail('');
      setMessage('');
    } catch {
      setError('Network error while sending. Please copy our email or use WhatsApp.');
    } finally {
      setSending(false);
    }
  }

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

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ws-quick-email-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-6 text-[#1D1D1F] shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0071E3]">
                  Direct Email
                </p>
                <h3 id="ws-quick-email-title" className="ws-display mt-1 text-xl font-bold">
                  Message {WEBSISTA_SITE.email}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close email dialog"
                className="ws-focus-light inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="ws-btn ws-focus-light inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 bg-[#F5F5F7] px-3.5 py-2 text-xs font-semibold text-[#1D1D1F] hover:bg-black/8"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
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
                href={WEBSISTA_SITE.emailHref}
                className="ws-btn ws-focus-light inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#1D1D1F] hover:border-[#0071E3]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Open Mail App
              </a>
            </div>

            {sentRef ? (
              <div className="mt-5 rounded-2xl bg-[#F5F5F7] p-5 text-sm">
                <p className="font-semibold text-[#1D1D1F]">
                  Message delivered to {WEBSISTA_SITE.email}.
                </p>
                <p className="mt-1 text-[#6E6E73]">
                  Reference: <span className="ws-tabular font-semibold">{sentRef}</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSend} className="mt-5 space-y-3.5">
                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
                  >
                    {error}
                  </p>
                )}

                <div>
                  <label htmlFor="qe-name" className="block text-xs font-semibold text-[#1D1D1F]">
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
                    className="ws-focus-light mt-1 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1D1D1F]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="qe-phone"
                      className="block text-xs font-semibold text-[#1D1D1F]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="qe-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="ws-focus-light ws-tabular mt-1 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1D1D1F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="qe-email"
                      className="block text-xs font-semibold text-[#1D1D1F]"
                    >
                      Your Email (for reply)
                    </label>
                    <input
                      id="qe-email"
                      type="email"
                      value={replyEmail}
                      onChange={(e) => setReplyEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="ws-focus-light mt-1 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1D1D1F]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="qe-msg" className="block text-xs font-semibold text-[#1D1D1F]">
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
                    className="ws-focus-light mt-1 w-full rounded-xl border border-black/12 bg-[#F5F5F7] px-3.5 py-2.5 text-sm text-[#1D1D1F]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="ws-btn ws-focus-light flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0071E3] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0077ED] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {sending ? 'Sending...' : `Send to ${WEBSISTA_SITE.email}`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function EmailIconBadge() {
  return <Mail className="h-5 w-5 text-[#0071E3]" aria-hidden="true" />;
}
