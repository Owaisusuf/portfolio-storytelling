import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { WEBSISTA_SITE } from '@/lib/websasta/config';
import { EmailActionButton } from './EmailActionButton';

export function WebSastaFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/8 bg-[#F5F5F7] py-14 text-[#1D1D1F]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="min-w-0 md:col-span-5">
            <Link
              href="/websasta"
              className="ws-display ws-focus-light text-xl font-bold tracking-tight text-[#1D1D1F]"
            >
              websasta<span className="text-[#0071E3]">.</span>
            </Link>
            <p className="mt-2 text-xs font-semibold text-[#0071E3]">{WEBSISTA_SITE.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6E6E73]">
              Affordable website development, landing page design, unlimited custom builds, graphic
              design and tech support across Kashmir and India.
            </p>
          </div>

          <div className="min-w-0 md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E73]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#work" className="ws-focus-light text-[#1D1D1F] hover:text-[#0071E3]">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#services" className="ws-focus-light text-[#1D1D1F] hover:text-[#0071E3]">
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="ws-focus-light text-[#1D1D1F] hover:text-[#0071E3]">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#process" className="ws-focus-light text-[#1D1D1F] hover:text-[#0071E3]">
                  Process
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0 md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E73]">
              Contact &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={WEBSISTA_SITE.phoneHref}
                  className="ws-focus-light ws-tabular text-[#1D1D1F] hover:text-[#0071E3]"
                >
                  {WEBSISTA_SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <EmailActionButton className="ws-focus-light text-[#1D1D1F] hover:text-[#0071E3]">
                  {WEBSISTA_SITE.email}
                </EmailActionButton>
              </li>
              <li>
                <a
                  href={WEBSISTA_SITE.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ws-focus-light inline-flex items-center gap-1.5 text-[#1D1D1F] hover:text-[#0071E3]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  @{WEBSISTA_SITE.social.instagramHandle}
                </a>
              </li>
              <li>
                <Link
                  href="/websasta/privacy"
                  className="ws-focus-light text-[#1D1D1F] hover:text-[#0071E3]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/websasta/terms"
                  className="ws-focus-light text-[#1D1D1F] hover:text-[#0071E3]"
                >
                  Terms &amp; Project Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-black/10 pt-6 text-xs text-[#6E6E73] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} WebSasta. All rights reserved.</p>
          <p>
            Part of{' '}
            <Link href="/" className="ws-focus-light font-semibold text-[#1D1D1F] hover:text-[#0071E3]">
              owaisism.in
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
