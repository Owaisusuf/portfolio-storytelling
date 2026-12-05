import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroVisual } from './HeroVisual';

export function HeroSection() {
  return (
    <section
      aria-labelledby="websasta-hero-heading"
      className="border-b border-[#080F1D]/10 bg-[#F5F6F2] pb-14 pt-8 text-[#080F1D] sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-12">
          {/* Left Editorial Typography (~47%) */}
          <div className="min-w-0">
            <div className="ws-anim-up flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4B5563]">
              <span className="h-px w-6 bg-[#080F1D]/35" aria-hidden="true" />
              <span>Digital Design Studio &middot; Kashmir &amp; India</span>
            </div>

            <h1
              id="websasta-hero-heading"
              style={{ animationDelay: '60ms' }}
              className="ws-display ws-anim-up mt-5 text-[clamp(2.55rem,4.7vw,4.9rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[#080F1D]"
            >
              <span className="block sm:whitespace-nowrap">Big ideas.</span>
              <span className="block sm:whitespace-nowrap">Small budgets.</span>
              <span className="block text-[#1668E3] sm:whitespace-nowrap">Better websites.</span>
            </h1>

            <p
              style={{ animationDelay: '130ms' }}
              className="ws-anim-up mt-6 max-w-md text-base leading-relaxed text-[#4B5563] sm:text-lg"
            >
              Professional websites and creative design for ambitious businesses. Built with care,
              priced for everyone.
            </p>

            <div
              style={{ animationDelay: '200ms' }}
              className="ws-anim-up mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5"
            >
              <a
                href="#enquiry"
                className="ws-btn ws-focus-light ws-tabular group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#080F1D] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#1668E3] sm:w-auto sm:text-base"
              >
                Get a Website — From ₹999
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#work"
                className="ws-focus-light group inline-flex items-center gap-1.5 border-b border-[#080F1D]/30 pb-1 text-sm font-semibold text-[#080F1D] transition-colors hover:border-[#1668E3] hover:text-[#1668E3] sm:text-base"
              >
                Explore Our Work
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div
              style={{ animationDelay: '260ms' }}
              className="ws-anim-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#080F1D]/12 pt-4 text-xs font-medium text-[#4B5563]"
            >
              <span>Domain and hosting charges extra.</span>
              <span aria-hidden="true">&middot;</span>
              <span className="text-[#080F1D]">Preview before final payment.</span>
            </div>
          </div>

          {/* Right Art-Directed Real Portfolio Composition (~55%) */}
          <div className="min-w-0">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
