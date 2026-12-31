'use client';

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  /** up = rises into place, print = appears left to right like a passbook printer */
  variant?: 'up' | 'print';
  className?: string;
};

/** Animates its children in once, when they enter the viewport. */
export function Reveal({ children, as: Tag = 'div', delay = 0, variant = 'up', className = '' }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-variant={variant} style={{ '--delay': `${delay}ms` } as CSSProperties} className={`reveal ${inView ? 'is-visible' : ''} ${className}`}>
      {children}
    </Tag>
  );
}

/** Cycles through words with a short slide transition. */
export function RotatingWord({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="inline-grid overflow-hidden align-bottom">
      {/* Every word is laid out so the line keeps the width of the longest one. */}
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <span key={i} className="word-swap col-start-1 row-start-1 text-rose">
        {words[i]}
      </span>
    </span>
  );
}
