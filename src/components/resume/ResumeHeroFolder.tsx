'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download, ExternalLink, Mail } from 'lucide-react';
import {
  RESUME_PROFILE,
  RESUME_PROJECTS,
  RESUME_QUICK_FACTS,
  RESUME_WORKFLOW,
} from '@/lib/resume/data';

type FolderTab = 'cv' | 'projects' | 'workflow';

export function ResumeHeroFolder() {
  const [activeTab, setActiveTab] = useState<FolderTab>('cv');

  return (
    <section id="top" className="mx-auto max-w-[960px] px-4 pb-6 pt-7 sm:px-6 sm:pt-9">
      <p className="rp-no-print mb-3.5 text-center text-[15px] text-white/86">
        One file, three tabs. Pick a tab to flip the page.
      </p>

      {/* Outer Folder Container */}
      <div className="rp-folder-shell rounded-[28px] bg-[#d2e2fa] p-2.5 sm:p-4">
        {/* Folder Tab Strip */}
        <div
          role="tablist"
          aria-label="Application file tabs"
          className="rp-no-print flex items-end gap-1.5 px-1 sm:gap-2 sm:px-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cv'}
            onClick={() => setActiveTab('cv')}
            className={`rp-focus flex h-[46px] flex-1 cursor-pointer items-center justify-center rounded-t-[14px] px-4 text-[15px] font-semibold transition-colors sm:flex-none sm:px-6 ${
              activeTab === 'cv' ? 'rp-tab-active' : 'rp-tab-idle'
            }`}
          >
            CV
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'projects'}
            onClick={() => setActiveTab('projects')}
            className={`rp-focus flex h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-t-[14px] px-4 text-[15px] font-semibold transition-colors sm:flex-none sm:px-6 ${
              activeTab === 'projects' ? 'rp-tab-active' : 'rp-tab-idle'
            }`}
          >
            <span>Projects</span>
            <span className="rp-tnum hidden h-5 min-w-5 items-center justify-center rounded-full bg-[#e3edfb] px-1.5 text-[12px] font-semibold text-[#1346b5] sm:inline-flex">
              {RESUME_PROJECTS.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'workflow'}
            onClick={() => setActiveTab('workflow')}
            className={`rp-focus flex h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-t-[14px] px-4 text-[15px] font-semibold transition-colors sm:flex-none sm:px-6 ${
              activeTab === 'workflow' ? 'rp-tab-active' : 'rp-tab-idle'
            }`}
          >
            <span>Workflow</span>
            <span className="rp-tnum hidden h-5 min-w-5 items-center justify-center rounded-full bg-[#e3edfb] px-1.5 text-[12px] font-semibold text-[#1346b5] sm:inline-flex">
              {RESUME_WORKFLOW.length}
            </span>
          </button>
        </div>

        {/* Inner White Paper Sheet */}
        <div className="rp-card !rounded-[20px] px-6 py-9 sm:px-12 sm:py-12">
          {activeTab === 'cv' && (
            <div role="tabpanel" aria-label="CV Overview">
              {/* Centered Identity Header (No Photo, No Father's Name) */}
              <div className="mx-auto max-w-[660px] text-center">
                <h1 className="rp-serif text-[40px] leading-[1.06] tracking-[-0.01em] text-[#142038] sm:text-[60px]">
                  {RESUME_PROFILE.name}
                </h1>

                <p className="mx-auto mt-3.5 max-w-[46ch] text-[17px] leading-[1.45] text-[#142038] sm:text-[20px]">
                  {RESUME_PROFILE.headline}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[14px] sm:text-[15px]">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#1346b5]">
                    <span
                      aria-hidden="true"
                      className="rp-status-dot h-2.5 w-2.5 rounded-full bg-[#1f63e0]"
                    />
                    {RESUME_PROFILE.availability}
                  </span>
                  <span className="text-[#566178]">{RESUME_PROFILE.location}</span>
                </div>

                <div className="rp-no-print mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={RESUME_PROFILE.cvPdfPath}
                    download={RESUME_PROFILE.cvPdfDownloadName}
                    className="rp-focus rp-hero-cta-shadow inline-flex h-[46px] items-center gap-2 rounded-full bg-[#1f63e0] px-6 text-[15px] font-semibold text-white transition-all hover:bg-[#1346b5] active:scale-[0.98]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV (PDF)
                  </a>

                  <a
                    href={RESUME_PROFILE.emailHref}
                    className="rp-focus inline-flex h-[46px] items-center gap-2 rounded-full bg-transparent px-6 text-[15px] font-semibold text-[#1346b5] shadow-[inset_0_0_0_1.5px_#dce5f3] transition-colors hover:bg-[#eef4fd]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email me
                  </a>
                </div>
              </div>

              <hr className="my-8 border-t border-[#dce5f3] sm:my-10" />

              {/* For Recruiters Quick-Facts Grid */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="rp-serif text-[24px] leading-[1.2] text-[#142038]">
                    For recruiters
                  </h2>
                  <p className="text-[14px] text-[#566178]">
                    The quick details you would ask on a first call
                  </p>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-x-10 md:grid-cols-2">
                  {RESUME_QUICK_FACTS.map((item) => (
                    <div
                      key={item.label}
                      className="flex gap-4 border-b border-[#dce5f3] py-4"
                    >
                      <dt className="w-[112px] shrink-0 text-[14px] leading-[1.45] text-[#566178]">
                        {item.label}
                      </dt>
                      <dd className="min-w-0 flex-1">
                        <p className="text-[16px] font-semibold leading-[1.4] text-[#142038]">
                          {item.value}
                        </p>
                        {item.subnote && (
                          <p className="mt-0.5 text-[14px] leading-[1.4] text-[#566178]">
                            {item.subnote}
                          </p>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#566178]">
                  <span>{RESUME_PROFILE.updatedLabel}</span>
                  <Link
                    href="/"
                    className="rp-focus inline-flex items-center gap-1 font-medium text-[#1346b5] hover:underline"
                  >
                    {RESUME_PROFILE.portfolioDisplay}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div role="tabpanel" aria-label="Selected Projects">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="rp-serif text-[28px] leading-[1.2] text-[#142038]">
                  Selected projects
                </h2>
                <a
                  href="#projects"
                  className="rp-focus text-[14px] font-semibold text-[#1f63e0] hover:underline"
                >
                  Scroll to full showcase ↓
                </a>
              </div>

              <div className="mt-6 divide-y divide-[#dce5f3] border-t border-[#dce5f3]">
                {RESUME_PROJECTS.map((project) => (
                  <a
                    key={project.id}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rp-focus group flex flex-col gap-4 py-5 transition-colors hover:bg-[#eef4fd]/55 sm:flex-row sm:items-center sm:px-3"
                  >
                    <div className="relative h-[88px] w-full shrink-0 overflow-hidden rounded-[12px] border border-[#dce5f3] bg-[#eef4fd] sm:w-[140px]">
                      <Image
                        src={project.liveScreenshot}
                        alt={project.alt}
                        fill
                        sizes="140px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[18px] font-semibold text-[#142038] group-hover:text-[#1f63e0]">
                          {project.name}
                        </h3>
                        <ExternalLink
                          className="h-4 w-4 shrink-0 text-[#1f63e0]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 text-[14px] text-[#566178]">
                        {project.roleLabel} &middot; {project.industry} &middot; {project.year}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-[#c8e0ff] px-3 py-1 text-[13px] font-semibold text-[#142038]">
                        {project.liveUrl.replace('https://', '')}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'workflow' && (
            <div role="tabpanel" aria-label="Workflow and AI Tools">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="rp-serif text-[28px] leading-[1.2] text-[#142038]">
                  How I build things
                </h2>
                <span className="rounded-full bg-[#e3edfb] px-3 py-1 text-[13px] font-semibold text-[#1f63e0]">
                  Honest Workflow
                </span>
              </div>

              <div className="mt-6 divide-y divide-[#dce5f3] border-t border-[#dce5f3]">
                {RESUME_WORKFLOW.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-3">
                      <p className="text-[14px] font-semibold text-[#1f63e0]">{item.badge}</p>
                      <p className="mt-0.5 text-[13px] text-[#566178]">{item.tag}</p>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-[17px] font-semibold leading-[1.35] text-[#142038]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.5] text-[#566178]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-start">
                <a
                  href="#skills"
                  className="rp-focus rp-cta-shadow inline-flex h-[46px] items-center rounded-full bg-[#1f63e0] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1346b5]"
                >
                  See all skills &amp; tools
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
