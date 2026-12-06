'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Instagram, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { buildWhatsAppUrl, WEBSISTA_SITE } from '@/lib/websasta/config';
import { EmailActionButton } from './EmailActionButton';

const DRAWER_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#enquiry' },
];

export function WebSastaNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = window.localStorage.getItem('websasta-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
      queueMicrotask(() => setTheme(saved));
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.localStorage.setItem('websasta-theme', next);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'ws-nav-scrolled py-3.5'
            : 'bg-gradient-to-b from-black/55 via-black/20 to-transparent py-5 sm:py-7'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className={`ws-display ws-focus text-xl font-bold tracking-[-0.04em] transition-colors sm:text-[26px] ${
              scrolled ? 'text-[var(--ws-ink-strong)]' : 'text-[#f5f1e8]'
            }`}
            aria-label="WebSasta home"
          >
            websasta<span className={scrolled ? 'text-[var(--ws-accent)]' : 'text-[#d0ff00]'}>.</span>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <a
              href="#enquiry"
              className={`ws-focus group inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-all duration-200 active:scale-[0.97] sm:h-10 sm:px-5 sm:text-sm ${
                scrolled
                  ? 'bg-[var(--ws-pill-bg)] text-[var(--ws-pill-ink)] hover:opacity-90'
                  : 'bg-[#ffffff] text-[#141414] hover:bg-[#f5f1e8]'
              }`}
            >
              Start Project
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className={`ws-focus inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors sm:h-11 sm:w-11 ${
                scrolled
                  ? 'border-[var(--ws-border-strong)] text-[var(--ws-ink-strong)] hover:bg-[var(--ws-surface-hover)]'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="websasta-fullscreen-menu"
              className={`ws-focus inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors sm:h-11 sm:w-11 ${
                scrolled
                  ? 'border-[var(--ws-border)] text-[var(--ws-ink-strong)] hover:border-[var(--ws-border-strong)]'
                  : 'border-white/20 text-white hover:border-white/45'
              }`}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Curtain Menu Drawer matching Kokabe .hamenu */}
      <div
        id="websasta-fullscreen-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        data-open={menuOpen}
        className="ws-curtain fixed inset-0 z-50 grid bg-[#1d1d1d] text-[#f5f1e8] md:grid-cols-12"
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation menu"
          className="ws-focus fixed right-5 top-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#111111]/80 text-white transition-colors hover:bg-white hover:text-[#111111] sm:right-9 sm:top-7 sm:h-14 sm:w-14"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left Column: Oversized Editorial Links */}
        <nav
          aria-label="Primary sections"
          className="flex flex-col justify-center bg-[#111111] px-7 py-20 sm:px-14 md:col-span-7 lg:px-20"
        >
          <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.2em] text-white/45">
            WebSasta · Directory
          </p>
          <ul className="space-y-1.5 sm:space-y-2">
            {DRAWER_LINKS.map((item, idx) => (
              <li
                key={item.href}
                className="ws-drawer-item"
                style={{ transitionDelay: menuOpen ? `${160 + idx * 55}ms` : '0ms' }}
              >
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="ws-wipe-link ws-display ws-focus inline-flex items-baseline gap-4 py-1 text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[46px] lg:text-[52px]"
                >
                  <span className="ws-tabular text-xs font-medium tracking-[0.16em] text-white/35 sm:text-sm">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Column: Studio Contact Details */}
        <div className="hidden flex-col justify-between bg-[#1d1d1d] p-12 md:col-span-5 md:flex lg:p-16">
          <div>
            <p className="ws-display text-2xl font-bold tracking-[-0.03em] text-white">
              websasta<span className="text-[#d0ff00]">.</span>
            </p>
            <p className="mt-2 text-sm text-white/65">{WEBSISTA_SITE.tagline}</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              Clean landing pages, business websites, custom digital builds, graphic design &amp;
              reliable tech support for ambitious small businesses across Kashmir &amp; India.
            </p>
          </div>

          <div className="space-y-6 border-t border-white/10 pt-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">
                Studio Presence
              </p>
              <p className="mt-1.5 text-sm text-white/85">Srinagar, Kashmir · Serving Pan-India</p>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">
                Direct Inquiry
              </p>
              <div className="mt-2 flex flex-col items-start gap-1.5 text-sm">
                <EmailActionButton className="ws-focus text-white hover:underline">
                  {WEBSISTA_SITE.email}
                </EmailActionButton>
                <a
                  href={WEBSISTA_SITE.phoneHref}
                  className="ws-focus ws-tabular text-white/80 hover:text-white"
                >
                  {WEBSISTA_SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={WEBSISTA_SITE.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @websasta"
                className="ws-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-[#111]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={WEBSISTA_SITE.phoneHref}
                aria-label="Call WebSasta"
                className="ws-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-[#111]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="ws-focus inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-xs font-semibold text-[#111111] transition-opacity hover:opacity-90"
              >
                WhatsApp Studio
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
