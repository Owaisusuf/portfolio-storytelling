import { Check } from 'lucide-react';
import { TRUST_INDICATORS } from '@/lib/websasta/config';

export function TrustStrip() {
  return (
    <section
      aria-label="Key studio commitments"
      className="border-b border-[#080F1D]/10 bg-white py-5"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 lg:justify-between">
          {TRUST_INDICATORS.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#080F1D] sm:text-sm"
            >
              <Check className="h-4 w-4 shrink-0 text-[#1668E3]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
