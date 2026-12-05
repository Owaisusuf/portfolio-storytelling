import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Owaisism | Full-Stack Engineer & Digital Architect',
  description:
    'Personal portfolio of Owais — full-stack web architecture, AI workflows, and WebSasta digital design studio.',
  alternates: {
    canonical: 'https://owaisism.in',
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white selection:text-black">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 border-b border-white/10">
        <Link href="/" className="text-lg font-semibold tracking-tight text-white">
          owaisism<span className="text-zinc-400">.in</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-zinc-300" aria-label="Main navigation">
          <a href="#work" className="hover:text-white transition-colors">
            Focus
          </a>
          <Link
            href="/websasta"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-white hover:bg-white hover:text-black transition-colors"
          >
            WebSasta Studio <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">
          Kashmir &middot; Full-Stack Engineering
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl leading-[1.06]">
          Building reliable web software, AI systems, and practical digital products.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Independent software engineering and product architecture at owaisism.in. Looking for
          affordable website development or graphic design for your business? Visit our dedicated
          studio division, WebSasta.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/websasta"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black hover:bg-zinc-200 transition-colors"
          >
            Visit WebSasta Studio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="mailto:websasta10@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:border-white/50 transition-colors"
          >
            Get in Touch
          </a>
        </div>

        <section id="work" className="mt-24 border-t border-white/10 pt-14 grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-base font-medium text-white">Full-Stack Systems</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              End-to-end TypeScript, Next.js, and PostgreSQL applications engineered for speed and clarity.
            </p>
          </div>
          <div>
            <h2 className="text-base font-medium text-white">WebSasta Digital Agency</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Independent agency offering landing pages, business websites, and brand graphics for
              startups and small businesses.
            </p>
          </div>
          <div>
            <h2 className="text-base font-medium text-white">Performance &amp; Craft</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Mobile-first interfaces, clean information architecture, and measurable Core Web Vitals.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
        <span>&copy; {new Date().getFullYear()} owaisism.in</span>
        <Link href="/websasta" className="hover:text-zinc-300 transition-colors">
          WebSasta &mdash; Smart Design. Small Price.
        </Link>
      </footer>
    </div>
  );
}
