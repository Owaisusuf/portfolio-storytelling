import { PROCESS_STEPS, WHY_WEBSISTA_POINTS } from '@/lib/websasta/config';
import { ScrollReveal } from './ScrollReveal';

export function ProcessTimeline() {
  return (
    <section
      id="process"
      className="border-b border-[var(--ws-border)] bg-[var(--ws-bg)] py-20 text-[var(--ws-ink)] sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--ws-border)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--ws-subtle)]">
              04 &middot; Working Process
            </p>
            <h2 className="ws-display mt-3 text-[38px] font-medium leading-[0.95] tracking-[-0.04em] text-[var(--ws-ink-strong)] sm:text-[54px] lg:text-[64px]">
              <ScrollReveal variant="word-mask">Structured from brief to launch.</ScrollReveal>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--ws-muted)]">
              No guesswork, no surprise costs, and no fake rush timers. Every client previews the
              finished build before final balance payment.
            </p>
          </div>
        </div>

        {/* 5-Step Editorial Numbered Strip */}
        <div className="grid grid-cols-1 divide-y divide-[var(--ws-border)] border-b border-[var(--ws-border)] lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {PROCESS_STEPS.map((step, idx) => (
            <ScrollReveal
              key={step.number}
              variant="up"
              delayMs={idx * 70}
              className="flex flex-col justify-between py-7 lg:px-6 lg:py-9 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="ws-display ws-tabular text-3xl font-semibold tracking-tight text-[var(--ws-accent)]">
                {step.number}
              </span>
              <div className="mt-6">
                <h3 className="ws-display text-lg font-semibold tracking-tight text-[var(--ws-ink-strong)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ws-muted)]">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Studio Principles */}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-[var(--ws-muted)]">
          {WHY_WEBSISTA_POINTS.slice(0, 6).map((point) => (
            <span key={point} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ws-accent)]" aria-hidden="true" />
              {point}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
