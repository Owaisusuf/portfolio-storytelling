import { PROCESS_STEPS } from '@/lib/websasta/config';
import { Reveal } from './Reveal';

export function ProcessTimeline() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-[#0B223F] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
            How It Works
          </p>
          <h2
            id="process-heading"
            className="ws-display mt-3 text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white"
          >
            From idea to online.
            <br />
            In five clear steps.
          </h2>
        </div>

        <ol className="relative mt-14 grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-4">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delayMs={index * 55} className="flex">
              <li className="relative flex w-full flex-col justify-between rounded-2xl border border-white/12 bg-[#113159] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="ws-display ws-tabular text-3xl font-bold text-[#60A5FA]">
                      {step.number}
                    </span>
                    {index < PROCESS_STEPS.length - 1 && (
                      <span
                        className="ml-4 hidden h-px flex-1 bg-white/15 md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="ws-display mt-5 text-base font-semibold leading-snug text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {step.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
