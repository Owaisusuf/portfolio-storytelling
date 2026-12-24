'use client';

import { useEffect, useRef, useState } from 'react';

export function ResumeReveal({
  children,
  delayMs = 0,
  className = '',
  bidirectional = true,
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  bidirectional?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      queueMicrotask(() => setVisible(true));
      return;
    }

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight - 12 && rect.bottom > 12;
      if (bidirectional) {
        setVisible(inView);
      } else if (inView) {
        setVisible(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (bidirectional) {
          setVisible(entry.isIntersecting);
        } else if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.01, rootMargin: '-8px 0px -8px 0px' }
    );

    observer.observe(el);
    queueMicrotask(checkInView);
    window.addEventListener('scroll', checkInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkInView);
    };
  }, [bidirectional]);

  return (
    <div
      ref={ref}
      data-reveal={visible ? 'in' : 'out'}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
      className={`rp-reveal ${className}`}
    >
      {children}
    </div>
  );
}
