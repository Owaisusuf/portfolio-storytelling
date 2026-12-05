import { SERVICES } from '@/lib/websasta/config';
import { Reveal } from './Reveal';

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#0B223F] py-20 text-[#F3F7FD] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            Services &amp; Tech Support
          </p>
          <h2
            id="services-heading"
            className="ws-display mt-3 text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white"
          >
            Everything your business needs to look sharp and stay online.
          </h2>
        </div>

        <div className="mt-14 border-t border-white/12">
          {SERVICES.map((service, index) => (
            <Reveal key={service.number} delayMs={index * 50}>
              <div className="grid grid-cols-1 gap-4 border-b border-white/12 py-8 sm:py-9 md:grid-cols-12 md:items-center md:gap-8">
                <div className="min-w-0 md:col-span-3">
                  <span className="ws-display ws-tabular text-4xl font-bold tracking-tight text-[#60A5FA] sm:text-5xl">
                    {service.number}
                  </span>
                </div>
                <div className="min-w-0 md:col-span-9">
                  <h3 className="ws-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
                    {service.summary}
                  </p>
                  {service.note && (
                    <p className="mt-2 text-sm font-medium text-[#93C5FD]">{service.note}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
