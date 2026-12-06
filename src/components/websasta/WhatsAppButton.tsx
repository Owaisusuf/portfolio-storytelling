'use client';

import { useEffect, useState } from 'react';
import { ChevronUp, MessageCircle } from 'lucide-react';
import { trackWebSastaEvent } from '@/lib/websasta/analytics';
import { buildWhatsAppUrl } from '@/lib/websasta/config';

export function WhatsAppButton() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(ratio);
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with WebSasta on WhatsApp"
        onClick={() => trackWebSastaEvent('whatsapp_click', { location: 'floating_button' })}
        className="ws-focus inline-flex h-11 items-center gap-2 rounded-full border border-[var(--ws-border-strong)] bg-[var(--ws-bg)]/90 px-4 text-xs font-semibold text-[var(--ws-ink-strong)] shadow-xl backdrop-blur-md transition-transform duration-200 hover:scale-[1.03]"
      >
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366] text-white">
          <MessageCircle className="h-3 w-3" aria-hidden="true" />
        </span>
        <span>WhatsApp</span>
      </a>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="ws-focus relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[var(--ws-bg)]/90 text-[var(--ws-ink-strong)] shadow-xl backdrop-blur-md"
        >
          <svg
            className="absolute inset-0 h-11 w-11 -rotate-90"
            viewBox="0 0 44 44"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="var(--ws-border)"
              strokeWidth="1.5"
            />
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="var(--ws-ink-strong)"
              strokeWidth="1.5"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
