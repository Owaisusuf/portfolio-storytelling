'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { WEBSISTA_SITE } from '@/lib/websasta/config';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#enquiry' },
];

export function WebSastaNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#080F1D]/10 bg-[#F5F6F2]/94 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/websasta"
          className="ws-display ws-focus-light text-xl font-bold tracking-[-0.03em] text-[#080F1D] sm:text-2xl"
          aria-label="WebSasta home"
        >
          websasta<span className="text-[#1668E3]">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ws-focus-light text-[13px] font-medium tracking-[-0.01em] text-[#4B5563] transition-colors duration-150 hover:text-[#080F1D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#enquiry"
            className="ws-btn ws-focus-light group inline-flex items-center gap-1.5 rounded-full border border-[#080F1D] px-5 py-2 text-[13px] font-semibold text-[#080F1D] hover:bg-[#080F1D] hover:text-white"
          >
            Let&apos;s Talk
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#enquiry"
            className="ws-btn ws-focus-light inline-flex items-center justify-center rounded-full bg-[#080F1D] px-4 py-2 text-xs font-semibold text-white"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="websasta-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="ws-btn ws-focus-light inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#080F1D]/15 bg-white text-[#080F1D]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="websasta-mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#080F1D]/10 bg-[#F5F6F2] px-4 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="ws-focus-light block rounded-lg px-3 py-3 text-base font-medium text-[#080F1D] hover:bg-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#080F1D]/10 pt-4 text-sm text-[#4B5563]">
            <a href={WEBSISTA_SITE.phoneHref} className="ws-focus-light py-1 hover:text-[#080F1D]">
              {WEBSISTA_SITE.phoneDisplay}
            </a>
            <a href={WEBSISTA_SITE.emailHref} className="ws-focus-light py-1 hover:text-[#080F1D]">
              {WEBSISTA_SITE.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
