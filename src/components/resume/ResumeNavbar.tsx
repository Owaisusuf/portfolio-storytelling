'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, Menu, X } from 'lucide-react';
import { RESUME_PROFILE } from '@/lib/resume/data';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#projects' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Contact', href: '#contact' },
];

export function ResumeNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="rp-no-print pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-[#c8e0ff] shadow-[0_0_8px_rgba(200,224,255,0.8)] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
      <header className="rp-no-print sticky top-4 z-40 mx-auto w-full max-w-[1060px] px-4 sm:top-5 sm:px-6">
      <div className="rp-card flex items-center justify-between gap-4 !rounded-full px-5 py-2.5 sm:px-7 sm:py-3">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="rp-serif rp-focus text-[20px] leading-[1.2] text-[#142038] sm:text-[21px]"
        >
          {RESUME_PROFILE.name}
        </a>

        <nav aria-label="Resume sections" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={
                link.href === '#top'
                  ? (e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  : undefined
              }
              className="rp-focus text-[15px] font-medium text-[#142038]/78 transition-colors hover:text-[#1f63e0]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/"
            className="rp-focus text-[15px] font-medium text-[#142038]/78 transition-colors hover:text-[#1f63e0]"
          >
            owaisism.in
          </Link>
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={RESUME_PROFILE.cvPdfPath}
            download={RESUME_PROFILE.cvPdfDownloadName}
            className="rp-focus rp-cta-shadow inline-flex h-[46px] items-center gap-2 rounded-full bg-[#1f63e0] px-6 text-[15px] font-semibold text-white transition-all hover:bg-[#1346b5] active:scale-[0.98]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="rp-focus inline-flex h-10 items-center gap-2 rounded-full border border-[#dce5f3] bg-white px-4 text-[14px] font-semibold text-[#142038] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>
      </div>

      {mobileOpen && (
        <div className="rp-card mt-2.5 flex flex-col gap-2 p-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rp-focus rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#142038] hover:bg-[#eef4fd] hover:text-[#1f63e0]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="rp-focus rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#142038] hover:bg-[#eef4fd] hover:text-[#1f63e0]"
          >
            Portfolio (owaisism.in)
          </Link>
          <a
            href={RESUME_PROFILE.cvPdfPath}
            download={RESUME_PROFILE.cvPdfDownloadName}
            onClick={() => setMobileOpen(false)}
            className="rp-focus rp-cta-shadow mt-1 inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1f63e0] px-6 text-[15px] font-semibold text-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV (PDF)
          </a>
        </div>
      )}
    </header>
    </>
  );
}
