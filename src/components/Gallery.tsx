'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Shot } from '@/data/projects';
import { asset } from './asset';

export function Gallery({ shots, kind }: { shots: Shot[]; kind: 'web' | 'mobile' }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step]);

  const grid = kind === 'mobile' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2';

  return (
    <>
      <ul className={`grid gap-5 ${grid}`}>
        {shots.map((s, i) => (
          <li key={s.src}>
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left">
              <img
                src={asset(s.src)}
                alt={s.caption}
                loading="lazy"
                className={`w-full rounded-lg bg-sheet shadow-shot transition duration-300 group-hover:-translate-y-1 ${kind === 'mobile' ? 'aspect-[9/19.5] object-cover object-top' : 'aspect-[16/10] object-contain p-2'}`}
              />
              <span className="mt-2 block text-sm text-muted">{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={shots[open].caption} className="fixed inset-0 z-[60] flex flex-col bg-ink/95 p-4 backdrop-blur" onClick={close}>
          <div className="flex items-center justify-between text-sm text-sheet/80">
            <span>
              {open + 1} / {shots.length} · {shots[open].caption}
            </span>
            <button type="button" onClick={close} className="rounded-full px-3 py-1 hover:bg-white/10" aria-label="ปิด">
              ปิด ✕
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-3 py-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} className="shrink-0 rounded-full p-3 text-2xl text-white hover:bg-white/10" aria-label="ภาพก่อนหน้า">
              ‹
            </button>
            <img src={asset(shots[open].src)} alt={shots[open].caption} className="max-h-full max-w-full rounded-lg object-contain" />
            <button type="button" onClick={() => step(1)} className="shrink-0 rounded-full p-3 text-2xl text-white hover:bg-white/10" aria-label="ภาพถัดไป">
              ›
            </button>
          </div>
        </div>
      )}
    </>
  );
}
