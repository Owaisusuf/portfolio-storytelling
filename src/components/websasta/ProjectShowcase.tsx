'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { trackWebSastaEvent } from '@/lib/websasta/analytics';
import type { PortfolioProject } from '@/lib/websasta/config';
import { Reveal } from './Reveal';

interface ProjectShowcaseProps {
  project: PortfolioProject;
  reversed?: boolean;
}

export function ProjectShowcase({ project, reversed = false }: ProjectShowcaseProps) {
  return (
    <Reveal>
      <article className="group grid grid-cols-1 items-center gap-8 rounded-[28px] border border-black/8 bg-white p-5 sm:rounded-[34px] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        <div className={reversed ? 'min-w-0 lg:order-2 lg:col-span-7' : 'min-w-0 lg:col-span-7'}>
          <div
            className="ws-card-media relative overflow-hidden rounded-[20px] border border-black/6 sm:rounded-[24px]"
            style={{ backgroundColor: project.themeSurface }}
          >
            <Image
              src={project.coverImage}
              alt={project.alt}
              width={project.width}
              height={project.height}
              loading="lazy"
              sizes="(max-width: 1024px) 92vw, 56vw"
              className="block h-auto w-full object-contain"
            />
          </div>
        </div>

        <div className={reversed ? 'min-w-0 lg:order-1 lg:col-span-5' : 'min-w-0 lg:col-span-5'}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="ws-display ws-tabular text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
              {project.number}
            </span>
            <span className="h-4 w-px bg-black/15" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0071E3]">
              {project.industry}
            </span>
          </div>

          <h3 className="ws-display mt-4 text-2xl font-bold tracking-tight text-[#1D1D1F] sm:text-3xl">
            {project.name}
          </h3>

          <p className="mt-3 max-w-md text-base leading-relaxed text-[#6E6E73]">
            {project.description}
          </p>

          <p className="mt-4 text-xs font-medium text-[#6E6E73]">
            {project.artworkType === 'design concept'
              ? 'Design Concept — Illustrative UI Presentation'
              : 'Project Artwork — Promotional Presentation'}
          </p>

          <div className="mt-6">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWebSastaEvent('portfolio_link_click', {
                  project: project.id,
                  url: project.liveUrl,
                })
              }
              className="ws-btn ws-focus-light inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0071E3]"
            >
              Visit Live Website
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
