'use client';

import { useEffect, useRef, useState } from 'react';
import { RESUME_TIMELINE } from '@/lib/resume/data';

const TIMELINE_TICKS = ['2025 – Now', '2022 – 2025', '2018 – 2021', '2017 · 12th', '2015 · 10th'];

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
      { rootMargin: '-30% 0px -46% 0px', threshold: 0.1 }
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
      className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-20 sm:px-6 sm:pt-24"
    >
      <div className="text-center">
        <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
          2015 – now &middot; Career &amp; Schooling
        </span>
        <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
          Journey &amp; Experience
        </h2>
        <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
          Newest first — engineering builds, agency work, graduation, and schooling timeline.
        </p>
      </div>

      <div className="rp-card mt-8 p-6 sm:p-10">
        {/* Top Segmented Overview Bar */}
        <div role="group" aria-label="Career and schooling timeline overview">
          <p className="text-[14px] font-medium text-[#566178]">
            Click any segment to jump across roles and academic milestones
          </p>

          <div className="mt-3 grid grid-cols-10 gap-1.5">
            {RESUME_TIMELINE.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToMilestone(item.id)}
                  aria-label={`Jump to ${item.title} (${item.dateRange})`}
                  className={`rp-focus col-span-2 h-2.5 cursor-pointer rounded-full transition-colors ${
                    isActive ? 'bg-[#1f63e0]' : 'bg-[#c8e0ff] hover:bg-[#9ec4fb]'
                  }`}
                />
              );
            })}
          </div>

          <div className="rp-tnum mt-2 flex items-center justify-between text-[13px] text-[#566178]">
            {TIMELINE_TICKS.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>

        {/* 2-Column Split Timeline */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#dce5f3] pt-8 md:grid-cols-12">
          {/* Left Sticky Year & Organization Rail */}
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <p className="rp-serif rp-tnum text-[42px] leading-none text-[#1f63e0] sm:text-[48px]">
                {activeItem.startYear}
              </p>
              <p className="mt-2 text-[16px] font-semibold text-[#142038]">
                {activeItem.organization}
              </p>
              <p className="mt-0.5 text-[14px] text-[#566178]">{activeItem.badgeLabel}</p>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="relative space-y-5 pl-7 md:col-span-8">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[13px] top-4 w-[2px] bg-[#c8e0ff]"
            />

            {RESUME_TIMELINE.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  data-exp-id={item.id}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`relative rounded-[18px] p-5 transition-colors duration-300 ${
                    isActive ? 'bg-[#eef4fd]/80' : 'bg-transparent'
                  }`}
                >
                  {/* Circular Monogram Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-colors ${
                      isActive
                        ? 'border-[#1f63e0] bg-[#1f63e0] text-white'
                        : 'border-[#1f63e0] bg-white text-[#1f63e0]'
                    }`}
                  >
                    {item.monogram}
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rp-tnum text-[14px] font-medium text-[#566178]">
                      {item.dateRange}
                    </span>
                    <span className="rounded-full bg-[#e3edfb] px-2.5 py-0.5 text-[12px] font-semibold text-[#1346b5]">
                      {item.badgeLabel}
                    </span>
                  </div>

                  <h3
                    className={`rp-serif mt-2 text-[20px] leading-[26px] transition-colors duration-300 ${
                      isActive ? 'text-[#1f63e0]' : 'text-[#142038]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[14px] text-[#566178]">
                    {item.organization} &middot; {item.location}
                  </p>

                  <p className="mt-3 text-[15px] leading-[1.55] text-[#142038]">
                    {item.summary}
                  </p>

                  <p className="mt-3 text-[15px] leading-[1.5] text-[#142038]">
                    {item.highlightPrefix}
                    <mark className="rounded bg-[#c8e0ff] px-1.5 py-0.5 font-semibold text-[#142038]">
                      {item.highlightMark}
                    </mark>
                    {item.highlightSuffix}
                  </p>

                  {item.miniStats && (
                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {item.miniStats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-[14px] bg-[#e3edfb]/85 px-4 py-3"
                        >
                          <p className="rp-serif text-[20px] leading-tight text-[#1f63e0]">
                            {stat.value}
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#566178]">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#e3edfb] px-2.5 py-1.5 text-[13px] leading-none text-[#142038]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
