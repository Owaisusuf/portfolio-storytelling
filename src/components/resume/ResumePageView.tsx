'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, Printer } from 'lucide-react';
import {
  RESUME_EDUCATION,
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
        {/* Section 2: About Owais */}
        <section id="about" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-16 sm:px-6 sm:pt-24">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                In short
              </span>
              <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
                About Owais
              </h2>
              <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Frontend UI, backend APIs, Framer &amp; Canva design — powered by AI &amp; vibe coding.
              </p>
            </div>
          </ResumeReveal>

          <ResumeReveal delayMs={80}>
            <div className="rp-card mt-8 p-6 sm:p-10">
              <p className="text-[18px] font-semibold leading-[1.45] text-[#142038] sm:text-[20px]">
                I build full-stack web experiences and sharp brand visuals — mostly using AI tools and vibe coding to turn ideas into live production websites.
              </p>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#566178] sm:text-[16px]">
                From clean Next.js &amp; React interfaces to serverless backend lead pipelines, Vercel &amp; Cloudflare deployments, and Canva/Framer design systems, I focus on real shipped results.
              </p>

              <div className="mt-7 divide-y divide-[#dce5f3] border-t border-[#dce5f3]">
                {RESUME_HIGHLIGHTS.map((item, idx) => (
                  <ResumeReveal key={item.metric} delayMs={idx * 60}>
                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-center sm:gap-6">
                      <p className="rp-serif rp-tnum text-[30px] leading-none text-[#1f63e0] sm:col-span-4 sm:text-[34px]">
                        {item.metric}
                      </p>
                      <div className="sm:col-span-8">
                        <p className="text-[15px] leading-[1.5] text-[#142038] sm:text-[16px]">
                          {item.text}
                        </p>
                        <p className="mt-0.5 text-[14px] text-[#566178]">{item.period}</p>
                      </div>
                    </div>
                  </ResumeReveal>
                ))}
              </div>
            </div>
          </ResumeReveal>
        </section>

        {/* Section 3: Education */}
        <section id="education" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-20 sm:px-6 sm:pt-24">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                Academic background
              </span>
              <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Education
              </h2>
              <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Graduation in Computer Applications and schooling in Srinagar.
              </p>
            </div>
          </ResumeReveal>

          <ResumeReveal delayMs={80}>
            <div className="rp-card mt-8 p-6 sm:p-10">
              <div className="divide-y divide-[#dce5f3]">
                {RESUME_EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="grid grid-cols-1 gap-1.5 py-5 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                  >
                    <p className="rp-tnum text-[14px] font-semibold text-[#1f63e0] sm:col-span-3 sm:text-[15px]">
                      {edu.year}
                    </p>
                    <div className="sm:col-span-9">
                      <h3 className="text-[16px] font-semibold text-[#142038]">{edu.degree}</h3>
                      <p className="mt-0.5 text-[15px] text-[#566178]">{edu.institution}</p>
                      {edu.details && (
                        <p className="mt-1 text-[14px] text-[#566178]">{edu.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ResumeReveal>
        </section>

        {/* Section 4: Interactive Sticky Career & Schooling Timeline */}
        <ResumeExperienceCard />

        {/* Section 5: Selected Projects (Sticky Stacking Cards with Live Links) */}
        <section id="projects" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-20 sm:px-6 sm:pt-24">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                Live websites with links
              </span>
              <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Selected projects
              </h2>
              <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Real client websites designed, built, and launched — click any card to view live.
              </p>
            </div>
          </ResumeReveal>

          <div className="mt-8 space-y-5 sm:space-y-6">
            {RESUME_PROJECTS.map((project, idx) => (
              <a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ zIndex: idx + 1 }}
                className="rp-card rp-sticky-project rp-focus group grid grid-cols-1 overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 md:min-h-[275px] md:grid-cols-12"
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

          <div className="rp-no-print mt-8 text-center">
            <Link
              href="/#work"
              className="rp-focus rp-cta-shadow inline-flex h-[46px] items-center gap-2 rounded-full bg-[#1f63e0] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1346b5]"
            >
              See full WebSasta portfolio
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Section 6: Skills & Modern Tools with Icons */}
        <section id="skills" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-20 sm:px-6 sm:pt-24">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                Full-Stack, Design &amp; AI
              </span>
              <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Skills &amp; modern tools
              </h2>
              <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Frontend, backend APIs, cloud deployment, and creative tools used to ship live products.
              </p>
            </div>
          </ResumeReveal>

          <div className="rp-card mt-8 p-6 sm:p-10">
            <div className="divide-y divide-[#dce5f3]">
              {RESUME_SKILLS.map((row, idx) => (
                <ResumeReveal key={row.skill} delayMs={idx * 45}>
                  <div className="grid grid-cols-1 gap-3 py-5 first:pt-0 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-4">
                      <p className="text-[16px] font-semibold text-[#142038]">{row.skill}</p>
                      <p className="mt-0.5 text-[14px] text-[#566178]">{row.sublabel}</p>
                    </div>

                    <div className="sm:col-span-8">
                      <span className="inline-block rounded-full bg-[#c8e0ff] px-3.5 py-1 text-[15px] font-semibold text-[#1346b5]">
                        {row.proofBadge}
                      </span>
                      <p className="mt-2 text-[15px] leading-[1.5] text-[#142038]">
                        {row.description}
                      </p>
                      <p className="mt-1 text-[14px] text-[#566178]">{row.context}</p>
                    </div>
                  </div>
                </ResumeReveal>
              ))}
            </div>

            {/* Latest Tools Icon Grid */}
            <div className="mt-6 border-t border-[#dce5f3] pt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="rp-serif text-[22px] leading-[1.2] text-[#142038]">
                  Tools &amp; technologies I use
                </h3>
                <span className="text-[13px] font-medium text-[#566178]">
                  Frontend &middot; Backend &middot; Cloud &middot; Design
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {RESUME_TOOL_STACK.map((tool, idx) => (
                  <ResumeReveal key={tool.id} delayMs={(idx % 4) * 50}>
                    <div className="rp-tool-card flex h-full items-center gap-3 rounded-[14px] border border-[#dce5f3] bg-white px-3.5 py-3">
                      <span
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e3edfb]"
                        style={{ color: tool.accent }}
                      >
                        <ToolBrandIcon id={tool.id} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-semibold leading-tight text-[#142038]">
                          {tool.name}
                        </p>
                        <p className="truncate text-[11px] font-medium text-[#566178]">
                          {tool.category}
                        </p>
                      </div>
                    </div>
                  </ResumeReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: How I Build (Scroll-animated 3-Row Stack) */}
        <section id="workflow" className="mx-auto max-w-[880px] scroll-mt-24 px-4 pt-20 sm:px-6 sm:pt-24">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                How I build &amp; ship
              </span>
              <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Workflow &amp; style
              </h2>
              <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Mostly using AI to create things — vibe coding is my favorite way to build.
              </p>
            </div>
          </ResumeReveal>

          <div className="mt-8 space-y-4">
            {RESUME_WORKFLOW.map((card, idx) => (
              <ResumeReveal key={card.id} delayMs={idx * 70}>
                <article className="rp-row-card rp-tool-card grid grid-cols-1 items-center gap-4 border border-transparent p-6 sm:grid-cols-12 sm:px-7 sm:py-5">
                  <p className="text-[14px] font-semibold text-[#1f63e0] sm:col-span-2">
                    {card.tag}
                  </p>
                  <div className="sm:col-span-8">
                    <h3 className="text-[18px] font-semibold leading-[1.35] text-[#142038] sm:text-[19px]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.5] text-[#566178]">
                      {card.summary}
                    </p>
                  </div>
                  <div className="sm:col-span-2 sm:text-right">
                    <span className="inline-block rounded-full bg-[#e3edfb] px-3 py-1 text-[13px] font-semibold text-[#1346b5]">
                      {card.badge}
                    </span>
                  </div>
                </article>
              </ResumeReveal>
            ))}
          </div>
        </section>

        {/* Section 8: Complete Downloadable CV Card */}
        <section id="download-cv" className="rp-no-print mx-auto max-w-[880px] scroll-mt-24 px-4 pt-20 sm:px-6 sm:pt-24">
          <ResumeReveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
                PDF &middot; Complete ATS Resume
              </span>
              <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
                Download the CV
              </h2>
              <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
                Includes full stack, schooling &amp; college timeline, Canva/Framer workflow, and all 5 live project links.
              </p>
            </div>
          </ResumeReveal>

          <ResumeReveal delayMs={70}>
            <div className="rp-card mx-auto mt-8 flex max-w-[600px] flex-col items-center gap-6 p-7 sm:flex-row sm:p-8">
              {/* Miniature A4 Resume Thumbnail Preview */}
              <div
                aria-hidden="true"
                className="flex h-[204px] w-[146px] shrink-0 -rotate-2 flex-col justify-between rounded-[6px] border border-[#dce5f3] bg-white p-3.5 shadow-[0_8px_20px_rgba(19,70,181,0.14)]"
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
                <h3 className="rp-serif text-[26px] leading-[1.2] text-[#142038]">
                  Complete Resume PDF
                </h3>
                <p className="mt-1 text-[14px] text-[#566178]">
                  English &middot; All projects, schooling &amp; tools included
                </p>
                <p className="mt-0.5 text-[14px] text-[#566178]">{RESUME_PROFILE.updatedLabel}</p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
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
      <div className="rp-bottom-backdrop mt-20 pt-8 sm:mt-24">
        <section id="contact" className="mx-auto max-w-[880px] scroll-mt-24 px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#e3edfb] px-3.5 py-1 text-[14px] font-semibold text-[#1f63e0]">
              Replies within one working day
            </span>
            <h2 className="rp-serif mt-3 text-[36px] leading-[1.12] text-[#142038] sm:text-[44px]">
              Get in touch
            </h2>
            <p className="mt-2.5 text-[16px] leading-[1.5] text-[#566178] sm:text-[17px]">
              Email or WhatsApp works best. Happy to connect on projects or roles.
            </p>
          </div>

          <div className="rp-card mt-8 divide-y divide-[#dce5f3] px-5 py-2 sm:px-10">
            <a
              href={RESUME_PROFILE.emailHref}
              className="rp-focus group flex items-center gap-3 py-5 transition-colors hover:text-[#1f63e0] sm:gap-4"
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
              className="rp-focus group flex items-center gap-3 py-5 transition-colors hover:text-[#1f63e0] sm:gap-4"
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
              className="rp-focus group flex items-center gap-3 py-5 transition-colors hover:text-[#1f63e0] sm:gap-4"
            >
              <span className="w-[74px] shrink-0 text-[13px] text-[#566178] sm:w-[120px] sm:text-[14px]">
                WhatsApp
              </span>
              <span className="rp-tnum min-w-0 flex-1 truncate text-[15px] font-semibold text-[#142038] group-hover:text-[#1f63e0] sm:text-[18px]">
                {RESUME_PROFILE.whatsappDisplay}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#1f63e0]" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-3 py-5 sm:gap-4">
              <span className="w-[74px] shrink-0 text-[13px] text-[#566178] sm:w-[120px] sm:text-[14px]">
                Address
              </span>
              <span className="min-w-0 flex-1 text-[15px] font-semibold text-[#142038] sm:text-[18px]">
                {RESUME_PROFILE.shortLocation}
              </span>
            </div>

            <Link
              href="/"
              className="rp-focus group flex items-center gap-3 py-5 transition-colors hover:text-[#1f63e0] sm:gap-4"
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

        <footer className="mx-auto max-w-[880px] px-4 pb-12 pt-16 text-[14px] text-white sm:px-6 sm:pt-20">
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
