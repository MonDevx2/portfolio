'use client';

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

/** Calls back once when the element scrolls into view. */
function useInView<T extends Element>(once = true, rootMargin = '0px 0px -10% 0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin, threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin]);
  return [ref, inView] as const;
}

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  variant?: 'up' | 'left' | 'right' | 'zoom';
  className?: string;
};

/** Fades and slides its children in when they enter the viewport. */
export function Reveal({ children, as: Tag = 'div', delay = 0, variant = 'up', className = '' }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      data-variant={variant}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Counts from 0 (or a nearby start) up to `value` once visible. */
export function CountUp({ value, duration = 1600 }: { value: number; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const start = value > 1000 ? value - 40 : 0;
  const [n, setN] = useState(start);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(start + (value - start) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, start]);
  return <span ref={ref}>{n}</span>;
}

/** Cycles through words with a short slide/blur transition. */
export function RotatingWord({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* Reserve the width of the longest word so the line does not jump. */}
      <span className="invisible col-start-1 row-start-1">{words.reduce((a, b) => (a.length >= b.length ? a : b))}</span>
      <span key={i} className="word-swap gradient-text col-start-1 row-start-1" aria-live="polite">
        {words[i]}
      </span>
    </span>
  );
}

/** Card that tilts toward the cursor and shows a soft spotlight in its accent colour. */
export function SpotlightCard({ children, accent, className = '' }: { children: ReactNode; accent: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} style={{ '--accent': accent } as CSSProperties} className={`spotlight relative ${className}`}>
      {children}
    </div>
  );
}

/** Moves its children slightly against the cursor for a parallax feel. */
export function Parallax({ children, strength = 18, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      el.style.transform = `translate3d(${-x * strength}px, ${-y * strength}px, 0)`;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [strength]);
  return (
    <div ref={ref} className={`transition-transform duration-700 ease-out ${className}`}>
      {children}
    </div>
  );
}
