'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile } from '@/data/profile';

const nav = [
  { id: 'about', label: 'เกี่ยวกับ' },
  { id: 'projects', label: 'ผลงาน' },
  { id: 'experience', label: 'ประสบการณ์' },
  { id: 'skills', label: 'ทักษะ' },
];

function GitHubIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === '/' || pathname === '';
  const [active, setActive] = useState<string>(onHome ? '' : 'projects');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const listRef = useRef<HTMLDivElement>(null);

  // Scroll position: shrink the bar and fill the progress line.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      // Nothing is highlighted while the hero is on screen.
      if (onHome && window.scrollY < window.innerHeight * 0.5) setActive('');
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname, onHome]);

  // Scrollspy: highlight the section that sits under the navbar.
  useEffect(() => {
    if (!onHome) {
      setActive('projects');
      return;
    }
    const sections = nav.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (window.scrollY < window.innerHeight * 0.5) setActive('');
        else if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome, pathname]);

  const measure = useCallback(() => {
    const el = active ? linkRefs.current[active] : null;
    const list = listRef.current;
    if (!el || !list) return setIndicator((i) => ({ ...i, visible: false }));
    const a = el.getBoundingClientRect();
    const b = list.getBoundingClientRect();
    setIndicator({ left: a.left - b.left, width: a.width, visible: true });
  }, [active]);

  useLayoutEffect(() => {
    measure();
  }, [measure, scrolled]);

  useEffect(() => {
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  // Mobile menu: close on Escape and stop the page from scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`nav-shell pointer-events-auto relative mx-auto max-w-5xl rounded-full transition-all duration-500 ${
            scrolled ? 'nav-shell--scrolled' : ''
          }`}
        >
          <div className={`relative flex items-center justify-between gap-3 overflow-hidden rounded-full pl-2 pr-2 transition-all duration-500 sm:pl-3 ${scrolled ? 'h-14' : 'h-16'}`}>
            <Link href="/" className="group flex items-center gap-2.5 rounded-full py-1 pr-2 font-extrabold text-white" aria-label="กลับหน้าแรก">
              <span className="logo-mark grid h-9 w-9 place-items-center rounded-full text-sm text-ink">M</span>
              <span className="hidden flex-col leading-none sm:flex">
                <span>{profile.handle}</span>
                <span className="mt-0.5 text-[11px] font-normal text-slate-400">{profile.role}</span>
              </span>
            </Link>

            <div ref={listRef} className="relative hidden items-center md:flex">
              <span
                aria-hidden
                className="nav-indicator absolute inset-y-0 rounded-full transition-all duration-500 ease-[cubic-bezier(.2,.9,.3,1.2)]"
                style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width, opacity: indicator.visible ? 1 : 0 }}
              />
              {nav.map((item) => (
                <Link
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`/#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative z-10 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    active === item.id ? 'text-ink' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <a href={profile.links.github} className="grid h-10 w-10 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="GitHub">
                <GitHubIcon className="h-5 w-5" />
              </a>
              <Link href="/#contact" className="shine hidden rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink transition hover:bg-[#ffd36e] sm:inline-block">
                ติดต่อผม
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'}
                className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/10 md:hidden"
              >
                <span className="relative block h-3.5 w-5">
                  <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                  <span className={`absolute left-0 top-1.5 h-0.5 rounded bg-current transition-all duration-300 ${open ? 'w-0 opacity-0' : 'w-3.5'}`} />
                  <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
                </span>
              </button>
            </div>

            <span aria-hidden className="nav-progress absolute bottom-0 left-6 right-6 h-[2px] origin-left rounded-full" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`pointer-events-auto mx-auto mt-2 max-w-5xl origin-top overflow-hidden rounded-3xl border border-white/10 bg-ink/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
            open ? 'max-h-[80vh] scale-100 opacity-100' : 'pointer-events-none max-h-0 scale-95 opacity-0'
          }`}
        >
          <nav aria-label="เมนูหลัก" className="flex flex-col p-3">
            {[...nav, { id: 'contact', label: 'ติดต่อ' }].map((item, i) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-bold transition-all duration-500 ${
                  open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
                } ${active === item.id ? 'bg-white/10 text-gold' : 'text-white hover:bg-white/5'}`}
              >
                {item.label}
                <span className="text-sm text-slate-500">0{i + 1}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="กลับขึ้นด้านบน"
        className={`fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink text-gold shadow-lg ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1 ${
          progress > 0.15 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}
