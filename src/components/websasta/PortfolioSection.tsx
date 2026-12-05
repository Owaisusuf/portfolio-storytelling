import { PORTFOLIO_PROJECTS } from '@/lib/websasta/config';
import { ProjectShowcase } from './ProjectShowcase';

export function PortfolioSection() {
  const ordered = [...PORTFOLIO_PROJECTS].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section
      id="work"
      aria-labelledby="portfolio-heading"
      className="bg-[#F3F7FD] py-20 text-[#0F1B2D] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <p className="ws-tabular text-xs font-semibold uppercase tracking-[0.18em] text-[#1668E3]">
              Selected Work / 01–04
            </p>
            <h2
              id="portfolio-heading"
              className="ws-display mt-3 text-[clamp(2rem,4.8vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F1B2D]"
            >
              Real businesses.
              <br />
              Real websites.
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-4 lg:text-right">
            <p className="text-sm leading-relaxed text-[#6E6E73] sm:text-base">
              Explore our work across industries. Visuals shown are project artwork and design
              concepts; visit each live website directly.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-8">
          {ordered.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
