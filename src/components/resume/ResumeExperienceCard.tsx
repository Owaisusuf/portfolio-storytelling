'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { RESUME_TIMELINE } from '@/lib/resume/data';
import { ResumeReveal } from './ResumeReveal';

const TIMELINE_TICKS = ['2025 – Now', '2018 – 2021', '2017 · 12th', '2015 · 10th'];

export function ResumeExperienceCard() {
  const [activeId, setActiveId] = useState(RESUME_TIMELINE[0]?.id ?? '');
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-exp-id');
            if (id) setActiveId(id);
          }
        }
      },
      { rootMargin: '-18% 0px -45% 0px', threshold: 0.01 }
    );

    for (const el of Object.values(itemRefs.current)) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const activeItem =
    RESUME_TIMELINE.find((item) => item.id === activeId) ?? RESUME_TIMELINE[0];

  function jumpToMilestone(id: string) {
    setActiveId(id);
    itemRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  return (
    <section
      id="experience"
      className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-12 sm:px-6 sm:pt-16"
    >
      <div id="education" className="scroll-mt-24" />
      <ResumeReveal>
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
            2015 – now &middot; Experience &amp; Schooling
          </span>
          <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
            Journey &amp; Education
          </h2>
          <p className="mt-2 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
            Scroll to flip through each career and schooling milestone one by one.
          </p>
        </div>
      </ResumeReveal>

      {/* Compact Interactive Overview Strip */}
      <div className="rp-card mt-7 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[14px] font-semibold text-[#142038]">
            {activeItem.startYear} &middot; {activeItem.organization}
          </p>
          <span className="rounded-full bg-[#e3edfb] px-3 py-0.5 text-[12px] font-semibold text-[#1346b5]">
            {activeItem.badgeLabel}
          </span>
        </div>

        <div
          role="group"
          aria-label="Career and schooling timeline overview"
          className="mt-3 grid grid-cols-4 gap-1.5"
        >
          {RESUME_TIMELINE.map((item) => {
            const isActive = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToMilestone(item.id)}
                aria-label={`Jump to ${item.title} (${item.dateRange})`}
                className={`rp-focus h-2.5 cursor-pointer rounded-full transition-colors ${
                  isActive ? 'bg-[#1f63e0]' : 'bg-[#c8e0ff] hover:bg-[#9ec4fb]'
                }`}
              />
            );
          })}
        </div>

        <div className="rp-tnum mt-2 flex items-center justify-between text-[12px] text-[#566178] sm:text-[13px]">
          {TIMELINE_TICKS.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
      </div>

      {/* Sticky-Stacking Milestone Deck (One by One on Scroll) */}
      <div className="mt-5 space-y-5">
        {RESUME_TIMELINE.map((item, idx) => {
          const isActive = item.id === activeItem.id;
          return (
            <article
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              data-exp-id={item.id}
              onMouseEnter={() => setActiveId(item.id)}
              style={
                {
                  zIndex: idx + 1,
                  '--stack-i': idx,
                } as CSSProperties
              }
              className="rp-card rp-sticky-card border border-[#dce5f3]/80 p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
                {/* Left Milestone Year + Monogram */}
                <div className="flex items-center justify-between md:col-span-4 md:flex-col md:items-start md:justify-start">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-[12px] font-bold transition-colors ${
                        isActive
                          ? 'border-[#1f63e0] bg-[#1f63e0] text-white'
                          : 'border-[#1f63e0] bg-[#eef4fd] text-[#1f63e0]'
                      }`}
                    >
                      {item.monogram}
                    </span>
                    <p className="rp-serif rp-tnum text-[32px] leading-none text-[#1f63e0] sm:text-[40px]">
                      {item.startYear}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#e3edfb] px-3 py-1 text-[12px] font-semibold text-[#1346b5] md:mt-3">
                    {item.badgeLabel}
                  </span>
                </div>

                {/* Right Milestone Details */}
                <div className="md:col-span-8">
                  <p className="rp-tnum text-[13px] font-medium text-[#566178]">
                    {item.dateRange} &middot; {item.organization} &middot; {item.location}
                  </p>

                  <h3 className="rp-serif mt-1.5 text-[22px] leading-[1.22] text-[#142038] sm:text-[25px]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#142038] sm:text-[15px]">
                    {item.summary}
                  </p>

                  <p className="mt-2.5 text-[14.5px] leading-[1.5] text-[#142038] sm:text-[15px]">
                    {item.highlightPrefix}
                    <mark className="rounded bg-[#c8e0ff] px-1.5 py-0.5 font-semibold text-[#142038]">
                      {item.highlightMark}
                    </mark>
                    {item.highlightSuffix}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#e3edfb] px-2.5 py-1 text-[12.5px] font-medium leading-none text-[#1346b5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
