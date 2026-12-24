'use client';

import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, Printer } from 'lucide-react';
import {
  RESUME_HIGHLIGHTS,
  RESUME_PROFILE,
  RESUME_PROJECTS,
  RESUME_SKILLS,
  RESUME_TOOL_STACK,
  RESUME_WORKFLOW,
} from '@/lib/resume/data';
import { ResumeExperienceCard } from './ResumeExperienceCard';
import { ResumeHeroFolder } from './ResumeHeroFolder';
import { ResumeNavbar } from './ResumeNavbar';
import { ResumeReveal } from './ResumeReveal';
import { ToolBrandIcon } from './ToolIcons';

const TOOL_BY_ID = new Map(RESUME_TOOL_STACK.map((tool) => [tool.id, tool]));

export function ResumePageView() {
  return (
    <div className="min-h-screen">
      {/* Top Royal-to-Ice Gradient Zone (Navbar + Hero Folder) */}
      <div className="rp-top-backdrop">
        <ResumeNavbar />
        <ResumeHeroFolder />
      </div>

      {/* Main Ice-Blue Body Zone */}
      <main>
        {/* Section 2: Compact About Highlights */}
        <section id="about" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-10 sm:px-6 sm:pt-14">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                In short
              </span>
              <h2 className="rp-serif mt-3 text-[34px] leading-[1.12] text-[#142038] sm:text-[42px]">
                About Owais
              </h2>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Frontend UI, backend APIs, Framer &amp; Canva design — powered by AI &amp; vibe coding.
              </p>
            </div>
          </ResumeReveal>

          <ResumeReveal delayMs={60}>
            <div className="rp-card mt-6 p-5 sm:p-8">
              <p className="text-[17px] font-semibold leading-[1.45] text-[#142038] sm:text-[19px]">
                I build full-stack web experiences and sharp brand visuals — mostly using AI tools and vibe coding to turn ideas into live production websites.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#dce5f3] pt-5 sm:grid-cols-3 sm:gap-4">
                {RESUME_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.metric}
                    className="rounded-[16px] bg-[#eef4fd]/75 p-4"
                  >
                    <p className="rp-serif rp-tnum text-[26px] leading-none text-[#1f63e0] sm:text-[30px]">
                      {item.metric}
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.45] text-[#142038]">
                      {item.text}
                    </p>
                    <p className="mt-1.5 text-[12px] font-medium text-[#566178]">{item.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </ResumeReveal>
        </section>

        {/* Section 3: Journey & Education (Sticky-Stacking Cards) */}
        <ResumeExperienceCard />

        {/* Section 4: Selected Projects (Sticky-Stacking Cards with Live Links) */}
        <section id="projects" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-14 sm:px-6 sm:pt-18">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                Live websites with links
              </span>
              <h2 className="rp-serif mt-3 text-[34px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Selected projects
              </h2>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Real client websites designed, built, and launched — click any card to view live.
              </p>
            </div>
          </ResumeReveal>

          <div className="mt-7 space-y-5">
            {RESUME_PROJECTS.map((project, idx) => (
              <a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={
                  {
                    zIndex: idx + 1,
                    '--stack-i': idx,
                  } as CSSProperties
                }
                className="rp-card rp-sticky-project rp-focus group grid grid-cols-1 overflow-hidden border border-[#dce5f3]/80 transition-transform duration-300 hover:-translate-y-0.5 md:min-h-[270px] md:grid-cols-12"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#eef4fd] sm:aspect-[16/10] md:col-span-6 md:aspect-auto md:h-full">
                  <Image
                    src={project.liveScreenshot}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 440px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col justify-between p-4 sm:p-7 md:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[12px] sm:gap-2 sm:text-[13px]">
                      <span className="rp-tnum rounded-full bg-[#1f63e0] px-2.5 py-0.5 font-semibold text-white sm:px-3">
                        {project.year}
                      </span>
                      <span className="rounded-full bg-[#e3edfb] px-2.5 py-0.5 font-semibold text-[#1346b5] sm:px-3">
                        {project.roleLabel}
                      </span>
                      <span className="text-[#566178]">{project.industry}</span>
                    </div>

                    <h3 className="rp-serif mt-2 text-[21px] leading-[1.2] text-[#142038] sm:mt-3 sm:text-[26px]">
                      {project.name}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.5] text-[#566178] sm:mt-2 sm:line-clamp-none sm:text-[15px] sm:leading-[1.55]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-3.5 sm:mt-5">
                    <span className="inline-block rounded-full bg-[#c8e0ff] px-3 py-1 text-[13px] font-semibold text-[#142038] sm:px-3.5 sm:py-1.5 sm:text-[15px]">
                      {project.highlightPill}
                    </span>

                    <div className="mt-2.5 flex items-center gap-1.5 text-[14px] font-semibold text-[#1f63e0] sm:mt-3.5 sm:text-[15px]">
                      <span>Visit live site</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="rp-no-print mt-7 text-center">
            <Link
              href="/#work"
              className="rp-focus rp-cta-shadow inline-flex h-[46px] items-center gap-2 rounded-full bg-[#1f63e0] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1346b5]"
            >
              See full WebSasta portfolio
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Section 5: Skills & Modern Tools (Sticky-Stacking Deck One by One) */}
        <section id="skills" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-14 sm:px-6 sm:pt-18">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                Full-Stack, Design &amp; AI
              </span>
              <h2 className="rp-serif mt-3 text-[34px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Skills &amp; modern tools
              </h2>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Scroll through each capability card and the exact tools behind it.
              </p>
            </div>
          </ResumeReveal>

          <div className="mt-7 space-y-5">
            {RESUME_SKILLS.map((row, idx) => {
              const tools = row.toolIds
                .map((id) => TOOL_BY_ID.get(id))
                .filter((item): item is NonNullable<typeof item> => Boolean(item));

              return (
                <article
                  key={row.skill}
                  style={
                    {
                      zIndex: idx + 1,
                      '--stack-i': idx,
                    } as CSSProperties
                  }
                  className="rp-card rp-sticky-card border border-[#dce5f3]/80 p-5 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#1f63e0]">
                        0{idx + 1} &middot; {row.sublabel}
                      </p>
                      <h3 className="rp-serif mt-1 text-[23px] leading-[1.2] text-[#142038] sm:text-[26px]">
                        {row.skill}
                      </h3>
                    </div>

                    <span className="rounded-full bg-[#c8e0ff] px-3.5 py-1 text-[13px] font-semibold text-[#1346b5] sm:text-[14px]">
                      {row.proofBadge}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#142038] sm:text-[15.5px]">
                    {row.description}
                  </p>

                  {tools.length > 0 ? (
                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {tools.map((tool) => (
                        <div
                          key={tool.id}
                          className="rp-tool-card flex items-center gap-2.5 rounded-[12px] border border-[#dce5f3] bg-[#f8fbff] px-3 py-2.5"
                        >
                          <span
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e3edfb]"
                            style={{ color: tool.accent }}
                          >
                            <ToolBrandIcon id={tool.id} className="h-4 w-4" />
                          </span>
                          <span className="text-[13px] font-semibold leading-tight text-[#142038]">
                            {tool.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {RESUME_PROFILE.languages.map((lang) => (
                        <span
                          key={lang}
                          className="rounded-full bg-[#e3edfb] px-3.5 py-1.5 text-[13.5px] font-semibold text-[#1346b5]"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="mt-3 text-[13px] text-[#566178]">{row.context}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 6: Workflow & Style (Sticky-Stacking Cards) */}
        <section id="workflow" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-14 sm:px-6 sm:pt-18">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                How I build &amp; ship
              </span>
              <h2 className="rp-serif mt-3 text-[34px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Workflow &amp; style
              </h2>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Mostly using AI to create things — vibe coding is my favorite way to build.
              </p>
            </div>
          </ResumeReveal>

          <div className="mt-7 space-y-5">
            {RESUME_WORKFLOW.map((card, idx) => (
              <article
                key={card.id}
                style={
                  {
                    zIndex: idx + 1,
                    '--stack-i': idx,
                  } as CSSProperties
                }
                className="rp-card rp-sticky-card border border-[#dce5f3]/80 p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#1f63e0]">
                    0{idx + 1} &middot; {card.tag}
                  </span>
                  <span className="rounded-full bg-[#e3edfb] px-3 py-1 text-[12.5px] font-semibold text-[#1346b5]">
                    {card.badge}
                  </span>
                </div>
                <h3 className="rp-serif mt-2 text-[22px] leading-[1.25] text-[#142038] sm:text-[25px]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-[#566178] sm:text-[15.5px]">
                  {card.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Section 7: Complete Downloadable CV Card */}
        <section id="download-cv" className="rp-no-print mx-auto max-w-[880px] scroll-mt-24 px-4 pt-14 sm:px-6 sm:pt-18">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                PDF &middot; Complete ATS Resume
              </span>
              <h2 className="rp-serif mt-3 text-[34px] leading-[1.12] text-[#142038] sm:text-[42px]">
                Download the CV
              </h2>
            </div>
          </ResumeReveal>

          <ResumeReveal delayMs={60}>
            <div className="rp-card mx-auto mt-6 flex max-w-[600px] flex-col items-center gap-6 p-6 sm:flex-row sm:p-7">
              {/* Miniature A4 Resume Thumbnail Preview */}
              <div
                aria-hidden="true"
                className="flex h-[196px] w-[142px] shrink-0 -rotate-2 flex-col justify-between rounded-[6px] border border-[#dce5f3] bg-white p-3.5 shadow-[0_8px_20px_rgba(19,70,181,0.14)]"
              >
                <div>
                  <p className="rp-serif text-[11px] leading-tight text-[#142038]">
                    {RESUME_PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-[6px] leading-tight text-[#1f63e0]">
                    Full-Stack · Frontend · Design
                  </p>
                  <div className="my-1.5 h-px bg-[#dce5f3]" />
                  <p className="text-[6px] font-semibold text-[#1f63e0]">Stack &amp; Tools</p>
                  <p className="text-[5.5px] text-[#142038]">Next.js · React · JS · HTML · CSS</p>
                  <p className="text-[5.5px] text-[#566178]">Vercel · Node · Cloudflare · Framer · Canva</p>
                  <p className="mt-1.5 text-[6px] font-semibold text-[#1f63e0]">Education &amp; Journey</p>
                  <p className="text-[5.5px] text-[#142038]">BCA (2018–21) · 12th (2017) · 10th (2015)</p>
                  <p className="mt-1.5 text-[6px] font-semibold text-[#1f63e0]">5 Live Projects</p>
                  <p className="text-[5.5px] text-[#566178]">wonderwaytravels.in + 4 more</p>
                </div>
                <p className="text-[5.5px] text-[#566178]">{RESUME_PROFILE.email}</p>
              </div>

              <div className="text-center sm:text-left">
                <h3 className="rp-serif text-[25px] leading-[1.2] text-[#142038]">
                  Complete Resume PDF
                </h3>
                <p className="mt-1 text-[14px] text-[#566178]">
                  All projects, schooling, stack &amp; contact details included
                </p>
                <p className="mt-0.5 text-[13.5px] text-[#566178]">{RESUME_PROFILE.updatedLabel}</p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                  <a
                    href={RESUME_PROFILE.cvPdfPath}
                    download={RESUME_PROFILE.cvPdfDownloadName}
                    className="rp-focus rp-cta-shadow inline-flex h-[46px] items-center gap-2 rounded-full bg-[#1f63e0] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1346b5]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download PDF
                  </a>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="rp-focus inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#dce5f3] bg-white px-5 text-[14px] font-semibold text-[#1346b5] transition-colors hover:bg-[#eef4fd]"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Print View
                  </button>
                </div>
              </div>
            </div>
          </ResumeReveal>
        </section>
      </main>

      {/* Bottom Royal-Blue Contact & Footer Gradient Zone */}
      <div className="rp-bottom-backdrop mt-14 pt-6 sm:mt-16">
        <section id="contact" className="mx-auto max-w-[880px] scroll-mt-24 px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
              Replies within one working day
            </span>
            <h2 className="rp-serif mt-3 text-[34px] leading-[1.12] text-[#142038] sm:text-[42px]">
              Get in touch
            </h2>
            <p className="mt-2 text-[15px] leading-[1.5] text-[#566178] sm:text-[17px]">
              Email or WhatsApp works best. Happy to connect on projects or roles.
            </p>
          </div>

          <div className="rp-card mt-7 divide-y divide-[#dce5f3] px-5 py-2 sm:px-10">
            <a
              href={RESUME_PROFILE.emailHref}
              className="rp-focus group flex items-center gap-3 py-4 transition-colors hover:text-[#1f63e0] sm:gap-4 sm:py-5"
            >
              <span className="w-[74px] shrink-0 text-[13px] text-[#566178] sm:w-[120px] sm:text-[14px]">
                Email
              </span>
              <span className="min-w-0 flex-1 break-all text-[15px] font-semibold text-[#142038] group-hover:text-[#1f63e0] sm:truncate sm:text-[18px]">
                {RESUME_PROFILE.email}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#1f63e0]" aria-hidden="true" />
            </a>

            <a
              href={RESUME_PROFILE.phoneHref}
              className="rp-focus group flex items-center gap-3 py-4 transition-colors hover:text-[#1f63e0] sm:gap-4 sm:py-5"
            >
              <span className="w-[74px] shrink-0 text-[13px] text-[#566178] sm:w-[120px] sm:text-[14px]">
                Phone
              </span>
              <span className="rp-tnum min-w-0 flex-1 truncate text-[15px] font-semibold text-[#142038] group-hover:text-[#1f63e0] sm:text-[18px]">
                {RESUME_PROFILE.phoneDisplay}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#1f63e0]" aria-hidden="true" />
            </a>

            <a
              href={RESUME_PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rp-focus group flex items-center gap-3 py-4 transition-colors hover:text-[#1f63e0] sm:gap-4 sm:py-5"
            >
              <span className="w-[74px] shrink-0 text-[13px] text-[#566178] sm:w-[120px] sm:text-[14px]">
                WhatsApp
              </span>
              <span className="rp-tnum min-w-0 flex-1 truncate text-[15px] font-semibold text-[#142038] group-hover:text-[#1f63e0] sm:text-[18px]">
                {RESUME_PROFILE.whatsappDisplay}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#1f63e0]" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-3 py-4 sm:gap-4 sm:py-5">
              <span className="w-[74px] shrink-0 text-[13px] text-[#566178] sm:w-[120px] sm:text-[14px]">
                Address
              </span>
              <span className="min-w-0 flex-1 text-[15px] font-semibold text-[#142038] sm:text-[18px]">
                {RESUME_PROFILE.shortLocation}
              </span>
            </div>

            <Link
              href="/"
              className="rp-focus group flex items-center gap-3 py-4 transition-colors hover:text-[#1f63e0] sm:gap-4 sm:py-5"
            >
              <span className="w-[74px] shrink-0 text-[13px] text-[#566178] sm:w-[120px] sm:text-[14px]">
                Portfolio
              </span>
              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-[#142038] group-hover:text-[#1f63e0] sm:text-[18px]">
                {RESUME_PROFILE.portfolioDisplay}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#1f63e0]" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <footer className="mx-auto max-w-[880px] px-4 pb-10 pt-12 text-[14px] text-white sm:px-6 sm:pt-16">
          <p>&copy; {new Date().getFullYear()} {RESUME_PROFILE.name}</p>
          <p className="mt-1 text-white/85">
            {RESUME_PROFILE.shortLocation} &middot;{' '}
            <Link href="/" className="rp-focus underline decoration-white/50 hover:decoration-white">
              {RESUME_PROFILE.portfolioDisplay}
            </Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
