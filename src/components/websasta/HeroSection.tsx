'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS, TRUST_INDICATORS } from '@/lib/websasta/config';
import { ScrollReveal } from './ScrollReveal';

const SLIDES = [
  PORTFOLIO_PROJECTS[0], // Wonderway Tour and Travels (latest live Kashmir travel site)
  PORTFOLIO_PROJECTS[3], // KSS Ventures (clean architectural dark studio mockup)
  PORTFOLIO_PROJECTS[4], // The Lost Wonders (live Kashmir travel screenshot)
  PORTFOLIO_PROJECTS[2], // MAP Advertisers (live dark printing & branding site)
  PORTFOLIO_PROJECTS[1], // FM Cab Service (live Kashmir cab & travel site)
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = SLIDES[activeIndex];
  const slideImg =
    currentSlide.id === 'kss-ventures' ? currentSlide.coverImage : currentSlide.liveScreenshot;

  function prevSlide() {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function nextSlide() {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }

  return (
    <section id="hero" className="bg-[var(--ws-bg)] text-[#FFFFFF]">
      {/* Midnight Navy Hero Showcase with Deep Slate & Neon Lime Accents */}
      <div className="relative flex w-full flex-col justify-center overflow-hidden bg-[#080F1D] pb-10 pt-24 sm:pb-12 sm:pt-28 lg:min-h-[620px] lg:pb-14 lg:pt-32">
        {/* Subtle Midnight/Slate Radial Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_76%_42%,rgba(208,255,0,0.06),rgba(17,28,45,0.45)_45%,rgba(8,15,29,0)_76%)]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Typography & Conversion Column (~48%) — Continuous Scroll & Return Animation */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="up" delayMs={0}>
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#AAB4C2] sm:text-[13px]">
                WEBSISTA &middot; KASHMIR &amp; INDIA
              </p>
            </ScrollReveal>

            <h1 className="ws-display mt-4 max-w-[9.5ch] text-[44px] font-normal leading-[0.92] tracking-[-0.05em] text-[#FFFFFF] sm:text-[68px] lg:text-[84px]">
              <ScrollReveal variant="word-mask" delayMs={60}>
                Good design.
              </ScrollReveal>{' '}
              <span className="text-[#D0FF00]">
                <ScrollReveal variant="word-mask" delayMs={140}>
                  Better business.
                </ScrollReveal>
              </span>
            </h1>

            <ScrollReveal variant="up" delayMs={140}>
              <p className="mt-6 max-w-[38ch] text-[15px] font-normal leading-[1.6] text-[#AAB4C2] sm:text-base">
                Professional websites and creative design for ambitious businesses. Built with care,
                priced for everyone.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={200}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#enquiry"
                  className="ws-focus group inline-flex items-center gap-2 rounded-full bg-[#D0FF00] px-6 py-3 text-sm font-bold text-[#080F1D] transition-all duration-200 hover:brightness-95 active:scale-[0.97]"
                >
                  Get a Website &mdash; From ₹999
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#work"
                  className="ws-focus inline-flex items-center gap-1.5 border-b border-[#AAB4C2]/60 pb-1.5 text-[15px] font-normal text-[#FFFFFF] transition-colors hover:border-[#D0FF00] hover:text-[#D0FF00]"
                >
                  Explore Our Work
                </a>
              </div>

              <p className="mt-4 text-xs text-[#AAB4C2]/80">
                Domain and hosting charges extra. Transparent scope agreed before work starts.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Curated Showcase Stage (~52%) — Deep Slate Frame */}
          <ScrollReveal variant="right" delayMs={90} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#AAB4C2]/20 bg-[#111C2D] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080F1D]">
                <Image
                  key={currentSlide.id}
                  src={slideImg}
                  alt={currentSlide.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 94vw, 620px"
                  className="ws-hero-media-settle object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111C2D] via-[#111C2D]/45 to-transparent"
                />
              </div>

              {/* Clean Architectural Footer Bar on Showcase */}
              <div className="flex items-center justify-between gap-3 border-t border-[#AAB4C2]/15 bg-[#111C2D] px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#AAB4C2]">
                    {currentSlide.number} &middot; {currentSlide.industry} &middot;{' '}
                    {currentSlide.id === 'kss-ventures' ? 'Design Concept' : 'Live Website'}
                  </p>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="ws-display text-sm font-semibold text-[#FFFFFF] sm:text-base">
                      {currentSlide.name}
                    </span>
                    <a
                      href={currentSlide.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ws-focus inline-flex items-center gap-1 text-xs text-[#AAB4C2] hover:text-[#D0FF00]"
                    >
                      {currentSlide.liveUrl.replace('https://', '')}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Circular Showcase Switcher Controls */}
                <div className="flex items-center gap-2.5">
                  <span className="ws-tabular mr-1 text-xs font-medium tracking-[0.14em] text-[#AAB4C2]">
                    0{activeIndex + 1} / 0{SLIDES.length}
                  </span>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous showcase slide"
                    className="ws-focus inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AAB4C2]/30 text-[#FFFFFF] transition-colors hover:border-[#D0FF00] hover:bg-[#D0FF00] hover:text-[#080F1D]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next showcase slide"
                    className="ws-focus inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AAB4C2]/30 text-[#FFFFFF] transition-colors hover:border-[#D0FF00] hover:bg-[#D0FF00] hover:text-[#080F1D]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Compact Below-Hero Editorial Strip */}
      <div className="border-b border-[var(--ws-border)] bg-[var(--ws-bg)] py-7 text-center text-[var(--ws-ink)] sm:py-8">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-5 px-4 sm:px-6 lg:flex-row lg:px-8">
          <a
            href="#work"
            className="ws-focus group inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--ws-border-strong)] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ws-ink-strong)] transition-all duration-200 hover:bg-[var(--ws-ink-strong)] hover:text-[var(--ws-bg)] active:scale-[0.97]"
          >
            Check Our Portfolio
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <ul
            aria-label="WebSasta studio assurances"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ws-subtle)] lg:justify-end"
          >
            {TRUST_INDICATORS.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--ws-accent)]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
