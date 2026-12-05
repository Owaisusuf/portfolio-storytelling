import Image from 'next/image';
import { Check } from 'lucide-react';
import { WHY_WEBSISTA_POINTS } from '@/lib/websasta/config';
import { Reveal } from './Reveal';

export function WhyWebSasta() {
  return (
    <section
      aria-labelledby="why-websasta-heading"
      className="bg-[#EAF2FD] py-20 text-[#0F1B2D] sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0071E3]">
            Why WebSasta
          </p>
          <h2
            id="why-websasta-heading"
            className="ws-display mt-3 text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#1D1D1F]"
          >
            Good design shouldn&apos;t cost a fortune.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            Small businesses across Kashmir and India deserve clean, fast, credible websites and
            dependable tech support without agency bloat.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WHY_WEBSISTA_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-2xl border border-black/6 bg-white px-4 py-3 text-sm font-medium text-[#1D1D1F]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#0071E3]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="min-w-0 lg:col-span-6">
          <div className="rounded-[28px] border border-black/8 bg-white p-4 sm:rounded-[34px] sm:p-5">
            <div className="ws-card-media overflow-hidden rounded-[20px] bg-[#F5F5F7]">
              <Image
                src="/websasta/projects/kssventures/cover.webp"
                alt="KSS Ventures solar website design concept by WebSasta"
                width={1024}
                height={745}
                loading="lazy"
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="block h-auto w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#6E6E73]">
              <span>Mobile-first responsive engineering</span>
              <span className="font-semibold text-[#0071E3]">Preview before final payment</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
