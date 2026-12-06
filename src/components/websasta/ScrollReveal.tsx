'use client';

import { useEffect, useRef, useState } from 'react';

type RevealVariant = 'up' | 'left' | 'right' | 'word-mask';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}: ScrollRevealProps) {
  const divRef = useRef<HTMLDivElement | null>(null);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el: Element | null =
      variant === 'word-mask' ? spanRef.current : divRef.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      queueMicrotask(() => setVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // Continuous bidirectional reveal on every scroll up/down or anchor jump
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.06, rootMargin: '-12px 0px -12px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [variant]);

  if (variant === 'word-mask' && typeof children === 'string') {
    const words = children.split(' ');
    return (
      <span
        ref={spanRef}
        data-reveal={visible ? 'in' : 'out'}
        className={`inline ${className}`}
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
            <span
              className="ws-word-span inline-block"
              style={{
                transitionDelay: visible ? `${delayMs + idx * 55}ms` : '0ms',
              }}
            >
              {word}
              {idx < words.length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        ))}
      </span>
    );
  }

  return (
    <div
      ref={divRef}
      data-reveal={visible ? 'in' : 'out'}
      data-variant={variant}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
      className={`ws-reveal-block ${className}`}
    >
      {children}
    </div>
  );
}
