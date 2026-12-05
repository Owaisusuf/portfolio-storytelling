import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '@/lib/websasta/config';

const desktopProject = PORTFOLIO_PROJECTS[3]; // The Lost Wonders (1024x682 landscape UI concept)
const mobileProject = PORTFOLIO_PROJECTS[0]; // FM Cab Service (1024x1024 mobile site artwork)

export function HeroVisual() {
  return (
    <div className="relative w-full">
      {/* Art-directed layered portfolio presentation: 1 dominant desktop UI + 1 complementary mobile preview */}
      <div className="relative lg:pl-12">
        {/* Dominant Desktop Website Canvas */}
        <div
          style={{ animationDelay: '160ms' }}
          className="ws-anim-stage overflow-hidden rounded-[20px] border border-[#080F1D]/12 bg-white sm:rounded-[24px]"
        >
          <div className="flex items-center justify-between border-b border-[#080F1D]/8 bg-[#FAFAFA] px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#080F1D]/20" />
              <span className="h-2 w-2 rounded-full bg-[#080F1D]/20" />
              <span className="h-2 w-2 rounded-full bg-[#080F1D]/20" />
            </div>
            <a
              href={desktopProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ws-focus-light inline-flex items-center gap-1 text-[11px] font-medium text-[#4B5563] hover:text-[#1668E3]"
            >
              thelostwonders.in
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
              Design Concept
            </span>
          </div>

          <div className="ws-card-media relative aspect-[3/2] w-full overflow-hidden bg-[#EAF2FD]">
            <Image
              src={desktopProject.coverImage}
              alt={desktopProject.alt}
              width={desktopProject.width}
              height={desktopProject.height}
              priority
              sizes="(max-width: 1024px) 94vw, 52vw"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Complementary Mobile Website Presentation (actual mobile site UI, not a lock screen) */}
        <div
          style={{ animationDelay: '280ms' }}
          className="ws-anim-stage mt-4 grid grid-cols-12 items-end gap-4 sm:mt-0 sm:block"
        >
          <div className="col-span-6 overflow-hidden rounded-[18px] border border-[#080F1D]/14 bg-white p-1.5 sm:absolute sm:-bottom-8 sm:left-0 sm:z-10 sm:w-[210px] sm:rounded-[22px] md:w-[228px]">
            <div className="flex items-center justify-between px-2 pb-1.5 pt-0.5">
              <span className="text-[10px] font-semibold text-[#080F1D]">fmcabservice.in</span>
              <span className="text-[9px] uppercase tracking-wider text-[#6B7280]">Artwork</span>
            </div>
            <div className="ws-card-media aspect-square w-full overflow-hidden rounded-[12px] bg-[#F5F6F2] sm:rounded-[16px]">
              <Image
                src={mobileProject.coverImage}
                alt={mobileProject.alt}
                width={mobileProject.width}
                height={mobileProject.height}
                priority
                sizes="(max-width: 640px) 44vw, 228px"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Minimal Project Identification Strip */}
          <div className="col-span-6 flex flex-col justify-end border-l border-[#080F1D]/12 pl-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:border-l-0 sm:pl-56 lg:pl-60">
            <div>
              <p className="ws-tabular text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1668E3]">
                01–04 Featured Work
              </p>
              <p className="mt-0.5 text-xs text-[#4B5563]">
                Conceptual UI presentations &middot; Live client sites
              </p>
            </div>
            <a
              href="#work"
              className="ws-focus-light group mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#080F1D] hover:text-[#1668E3] sm:mt-0"
            >
              All projects
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
