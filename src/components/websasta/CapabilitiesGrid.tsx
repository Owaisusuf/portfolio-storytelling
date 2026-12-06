'use client';

import { ArrowUpRight } from 'lucide-react';
import { CAPABILITY_TILES, type CapabilityTile } from '@/lib/websasta/config';
import { ScrollReveal } from './ScrollReveal';

export function CapabilitiesGrid() {
  function handleTileClick(tile: CapabilityTile) {
    if (!tile.serviceOption) return;
    window.dispatchEvent(
      new CustomEvent('websasta:select-service', {
        detail: { service: tile.serviceOption },
      })
    );
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className="border-b border-[var(--ws-border)] bg-[var(--ws-bg)] py-14 text-[var(--ws-ink)] sm:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Kokabe .logo-bank-section */}
        <h2 className="ws-display text-center text-[28px] font-medium leading-none tracking-[-0.025em] text-[var(--ws-ink-strong)] sm:text-[42px] lg:text-[48px]">
          <ScrollReveal variant="word-mask">Clients &amp; Capabilities</ScrollReveal>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-[var(--ws-muted)]">
          Live websites shipped across Kashmir and business verticals we build for every day.
        </p>

        {/* 5-Column Zero-Radius Architectural Flip Grid matching Kokabe .logo-bank */}
        <ScrollReveal variant="up">
          <div className="mt-8 grid grid-cols-2 border-l border-t border-[var(--ws-border)] sm:grid-cols-3 lg:grid-cols-5">
          {CAPABILITY_TILES.map((tile) => {
            if (tile.href) {
              return (
                <a
                  key={tile.id}
                  href={tile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ws-flip-tile ws-focus flex h-[96px] flex-col justify-between border-b border-r p-4 text-left sm:h-[104px] sm:p-5"
                >
                  <span className="ws-flip-muted text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--ws-subtle)]">
                    {tile.category}
                  </span>
                  <div className="flex items-end justify-between gap-2">
                    <span className="ws-display text-base font-semibold tracking-tight sm:text-lg">
                      {tile.title}
                    </span>
                    <span className="ws-flip-muted inline-flex items-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ws-subtle)]">
                      Visit
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            }

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => handleTileClick(tile)}
                className="ws-flip-tile ws-focus flex h-[96px] flex-col justify-between border-b border-r p-4 text-left sm:h-[104px] sm:p-5"
              >
                <span className="ws-flip-muted text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--ws-subtle)]">
                  {tile.category}
                </span>
                <div className="flex items-end justify-between gap-2">
                  <span className="ws-display text-base font-semibold tracking-tight sm:text-lg">
                    {tile.title}
                  </span>
                  <span className="ws-flip-muted inline-flex items-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ws-subtle)]">
                    Enquire
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
