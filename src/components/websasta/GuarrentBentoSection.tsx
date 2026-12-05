import Image from 'next/image';
import { ArrowUpRight, Wrench } from 'lucide-react';
import { Reveal } from './Reveal';

export function GuarrentBentoSection() {
  return (
    <section
      aria-label="Studio architecture and tech support"
      className="bg-white pb-20 pt-6 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl space-y-5 px-4 sm:px-6 lg:px-8">
        {/* Guarrent 3-Panel Visual Row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Panel: Circular wave artwork + bold heading */}
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#0B223F]/8 bg-[#E9EEF5] p-6 sm:p-7">
              <div className="relative z-10 max-w-xs">
                <h2 className="ws-display text-xl font-bold uppercase leading-tight tracking-tight text-[#0F1B2D] sm:text-2xl">
                  How WebSasta Works: A Clear, Fast Workflow
                </h2>
              </div>

              <div className="relative mx-auto mt-4 h-48 w-48 overflow-hidden rounded-full border-4 border-white shadow-[0_20px_40px_-14px_rgba(22,104,227,0.35)] sm:h-56 sm:w-56">
                <Image
                  src="/websasta/hero/wave-orb.webp"
                  alt="Abstract cobalt glass wave graphic"
                  width={800}
                  height={800}
                  loading="lazy"
                  sizes="224px"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Middle Panel: Blue abstract top + 01 Transparent Scope card */}
          <Reveal delayMs={70} className="min-w-0 lg:col-span-3">
            <div className="relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-[26px] border border-[#0B223F]/8 bg-[#E2ECF9]">
              <Image
                src="/websasta/hero/wave-orb.webp"
                alt="Cobalt studio backdrop"
                width={800}
                height={800}
                loading="lazy"
                sizes="300px"
                className="absolute inset-0 h-full w-full object-cover opacity-85"
              />
              <div className="relative z-10 m-3 rounded-[20px] bg-white/94 p-5 backdrop-blur-md">
                <p className="ws-tabular text-xs font-semibold text-[#1668E3]">01</p>
                <h3 className="ws-display mt-1 text-base font-bold uppercase tracking-tight text-[#0F1B2D]">
                  Start Small or Unlimited
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5C73]">
                  Pick a ₹999 landing page or scale to unlimited pages, e-commerce and custom
                  features.
                </p>
                <div className="mt-4 flex justify-end">
                  <a
                    href="#pricing"
                    aria-label="Go to pricing plans"
                    className="ws-btn ws-focus-light inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0B223F]/12 bg-white text-[#0F1B2D] hover:border-[#1668E3] hover:text-[#1668E3]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Panel: Vertical gradient panel */}
          <Reveal delayMs={130} className="min-w-0 lg:col-span-4">
            <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#9EC5FA] via-[#3B82F6] to-[#124EB5] p-6 text-white sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
                  02 &middot; Craft
                </span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                  Mobile-First
                </span>
              </div>

              <div>
                <h3 className="ws-display text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                  Clean UI built for Instagram &amp; Google visitors
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                  Fast mobile loads, clear calls to action, and instant WhatsApp and web-form
                  enquiries on every device.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Dark Navy Spotlight Banner — matching Guarrent's "03 GET UPDATES" band */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#0B223F] px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="min-w-0 md:col-span-4">
                <p className="ws-tabular text-xs font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                  03
                </p>
                <h3 className="ws-display mt-2 text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                  Tech Support For Everyone
                </h3>
              </div>

              <div className="flex justify-center md:col-span-4">
                <div className="w-full max-w-[230px] rounded-[28px] border-4 border-[#1B3A63] bg-[#07193B] p-3 shadow-2xl">
                  <div className="text-center">
                    <p className="ws-display ws-tabular text-2xl font-bold text-white">9:41</p>
                  </div>
                  <div className="mt-3 rounded-2xl bg-white p-3 text-left text-[#0F1B2D]">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#1668E3] text-white">
                        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold">Support Active</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-[#4B5C73]">
                      Bug fixes, hosting, SSL, DNS &amp; layout repairs handled fast.
                    </p>
                  </div>
                </div>
              </div>

              <div className="min-w-0 md:col-span-4">
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  Whether we built your website or you already have one that needs fixing, domain
                  setup, or speed help — reach out directly from any phone or browser.
                </p>
                <a
                  href="#enquiry"
                  className="ws-btn ws-focus-dark mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#60A5FA] hover:text-white"
                >
                  Request Tech Support
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
