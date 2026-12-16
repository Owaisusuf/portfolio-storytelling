'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/lib/websasta/config';
import { ScrollReveal } from './ScrollReveal';

export function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'artwork' | 'live'>('artwork');
  const [stageVisible, setStageVisible] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // Continuous clip-path open/close reveal when scrolling up and down
        setStageVisible(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PORTFOLIO_PROJECTS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const activeProject: PortfolioProject = PORTFOLIO_PROJECTS[activeIndex];

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % PORTFOLIO_PROJECTS.length);
  }

  function selectSimilarProject(project: PortfolioProject) {
    window.dispatchEvent(
      new CustomEvent('websasta:select-service', {
        detail: { service: 'Business Website' },
      })
    );
    const el = document.getElementById('enquiry');
    el?.scrollIntoView({ behavior: 'smooth' });
    const reqInput = document.getElementById('ws-requirements') as HTMLTextAreaElement | null;
    if (reqInput && !reqInput.value.trim()) {
      reqInput.value = `Interested in a website similar to ${project.name} (${project.industry}).`;
      reqInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  return (
    <section id="work" className="bg-[var(--ws-bg)] pt-12 text-[var(--ws-ink)] sm:pt-16">
      {/* Section Header matching Kokabe .kok-home-services__shell */}
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-6 px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
            01 &middot; Selected Client Work
          </p>
          <h2 className="ws-display mt-3 text-[38px] font-medium leading-[0.95] tracking-[-0.04em] text-[var(--ws-ink-strong)] sm:text-[56px] lg:text-[72px]">
            <ScrollReveal variant="word-mask">Featured Work</ScrollReveal>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Toggle Artwork vs Live Website Evidence */}
          <div
            role="group"
            aria-label="Preview media mode"
            className="inline-flex rounded-full border border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] p-1 text-xs"
          >
            <button
              type="button"
              onClick={() => setViewMode('artwork')}
              aria-pressed={viewMode === 'artwork'}
              className={`ws-focus rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                viewMode === 'artwork'
                  ? 'bg-[var(--ws-ink-strong)] text-[var(--ws-bg)]'
                  : 'text-[var(--ws-muted)] hover:text-[var(--ws-ink-strong)]'
              }`}
            >
              Project Visual
            </button>
            <button
              type="button"
              onClick={() => setViewMode('live')}
              aria-pressed={viewMode === 'live'}
              className={`ws-focus rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                viewMode === 'live'
                  ? 'bg-[var(--ws-ink-strong)] text-[var(--ws-bg)]'
                  : 'text-[var(--ws-muted)] hover:text-[var(--ws-ink-strong)]'
              }`}
            >
              Live Screenshot
            </button>
          </div>

          <a
            href="#portfolio-index"
            className="ws-focus group inline-flex items-center gap-2 rounded-full border border-[var(--ws-border-strong)] px-6 py-2.5 text-sm font-medium text-[var(--ws-ink-strong)] transition-all duration-200 hover:bg-[var(--ws-ink-strong)] hover:text-[var(--ws-bg)]"
          >
            View All Work
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Full-Width Interactive Stage matching Midnight Navy + Deep Slate */}
      <div
        ref={stageRef}
        data-visible={stageVisible}
        className="ws-stage-shell relative w-full overflow-hidden bg-[#080F1D] text-[#FFFFFF]"
      >
        {/* Background Visual Layer */}
        <div key={`${activeProject.id}-${viewMode}`} className="ws-stage-media absolute inset-0">
          <Image
            src={
              viewMode === 'live'
                ? activeProject.liveScreenshot
                : activeProject.coverImage
            }
            alt={
              viewMode === 'live'
                ? `Live website screenshot of ${activeProject.name}`
                : activeProject.alt
            }
            fill
            sizes="100vw"
            className="object-cover object-center opacity-28"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080F1D] via-[#080F1D]/92 to-[#111C2D]/60"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080F1D] via-transparent to-[#080F1D]/65"
          />
        </div>

        {/* Stage Foreground Grid */}
        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-16 lg:py-14">
          {/* Left Active Project Details */}
          <div className="max-w-[540px] shrink-0">
            <span className="block h-[2px] w-7 bg-[#D0FF00]" aria-hidden="true" />
            <p
              key={`${activeProject.id}-meta`}
              className="ws-accordion-in mt-5 text-[14px] font-medium text-[#AAB4C2]"
            >
              {activeProject.name} &middot; {activeProject.industry} &middot;{' '}
              <span className="uppercase tracking-[0.12em] text-[#D0FF00]">
                {viewMode === 'live' ? 'live screenshot' : activeProject.artworkType}
              </span>
            </p>

            <h3
              key={activeProject.id}
              className="ws-display mt-3 text-[34px] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#FFFFFF] sm:text-[48px] lg:text-[56px]"
            >
              {activeProject.name.split(' ').map((word, idx, arr) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
                  <span
                    className="ws-kfw-word"
                    style={{ animationDelay: `${idx * 65}ms` }}
                  >
                    {word}
                    {idx < arr.length - 1 ? '\u00A0' : ''}
                  </span>
                </span>
              ))}
            </h3>

            <p
              key={`${activeProject.id}-desc`}
              className="ws-accordion-in mt-4 max-w-[42ch] text-[15px] leading-relaxed text-[#AAB4C2]"
              style={{ animationDelay: '90ms' }}
            >
              {activeProject.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {/* Neon Lime 36px Circle + Pill Border Button */}
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ws-focus group inline-flex items-center gap-3 rounded-full border border-[#AAB4C2]/40 py-1.5 pl-1.5 pr-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] transition-all duration-200 hover:border-[#D0FF00] hover:bg-[#111C2D]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D0FF00] text-[#080F1D] transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
                Visit Live Site
              </a>

              <button
                type="button"
                onClick={() => selectSimilarProject(activeProject)}
                className="ws-focus border-b border-[#AAB4C2]/45 pb-1 text-xs font-medium uppercase tracking-[0.12em] text-[#AAB4C2] transition-colors hover:border-[#D0FF00] hover:text-[#D0FF00]"
              >
                Request Similar Build
              </button>
            </div>
          </div>

          {/* Right Interactive Card Deck + Bottom Navigation Row */}
          <div className="flex flex-1 flex-col justify-end lg:pl-8">
            <div
              role="tablist"
              aria-label="Select featured client project"
              className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
            >
              {PORTFOLIO_PROJECTS.map((project, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`ws-focus group flex flex-col overflow-hidden rounded-[14px] border bg-[#111C2D] text-left transition-all duration-300 ${
                      selected
                        ? 'border-[#D0FF00] shadow-[0_22px_48px_rgba(0,0,0,0.65)] -translate-y-1.5'
                        : 'border-[#AAB4C2]/20 opacity-80 hover:-translate-y-1.5 hover:border-[#D0FF00]/65 hover:opacity-100'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080F1D]">
                      <Image
                        src={viewMode === 'live' ? project.liveScreenshot : project.coverImage}
                        alt={project.name}
                        fill
                        sizes="(max-width: 640px) 44vw, 220px"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="border-t border-[#AAB4C2]/15 bg-[#111C2D] px-3 py-2.5">
                      <p className="truncate text-[10px] font-medium uppercase tracking-[0.14em] text-[#AAB4C2]">
                        {project.number} &middot; {project.industry}
                      </p>
                      <p className="ws-display mt-0.5 truncate text-xs font-bold uppercase tracking-tight text-[#FFFFFF] sm:text-[13px]">
                        {project.name}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls: 52px Prev/Next + 2px Track + Counter */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="ws-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#AAB4C2]/30 text-[#FFFFFF] transition-colors hover:border-[#D0FF00] hover:bg-[#D0FF00] hover:text-[#080F1D] sm:h-[52px] sm:w-[52px]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="ws-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#AAB4C2]/30 text-[#FFFFFF] transition-colors hover:border-[#D0FF00] hover:bg-[#D0FF00] hover:text-[#080F1D] sm:h-[52px] sm:w-[52px]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[2px] flex-1 overflow-hidden bg-[#AAB4C2]/20" aria-hidden="true">
                <div
                  key={`${activeProject.id}-bar`}
                  className="ws-stage-progress-fill h-full w-full bg-[#D0FF00]"
                />
              </div>

              <span className="ws-display ws-tabular text-3xl font-semibold tracking-tight text-[#D0FF00] sm:text-5xl">
                {activeProject.number}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Concise Editorial 5-Project Archive Ledger (Live URLs + Honest Evidence Labels) */}
      <div
        id="portfolio-index"
        className="mx-auto max-w-[1320px] border-b border-[var(--ws-border)] px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between border border-[var(--ws-border)] bg-[var(--ws-surface-elevated)] p-5 transition-colors hover:border-[var(--ws-border-strong)]"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080F1D]">
                  <Image
                    src={project.liveScreenshot}
                    alt={`Live website preview of ${project.name}`}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[var(--ws-subtle)]">
                  <span className="ws-tabular">{project.number} &middot; {project.industry}</span>
                  <span>Live Site</span>
                </div>
                <h3 className="ws-display mt-1.5 text-lg font-semibold tracking-tight text-[var(--ws-ink-strong)]">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ws-muted)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--ws-border)] pt-3.5 text-xs">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ws-focus inline-flex items-center gap-1 font-semibold text-[var(--ws-ink-strong)] hover:text-[var(--ws-accent)]"
                >
                  {project.liveUrl.replace('https://', '')}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="ws-focus text-[var(--ws-subtle)] hover:text-[var(--ws-ink-strong)]"
                >
                  Inspect
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
