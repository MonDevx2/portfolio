import { useId } from 'react';

// Guilloche rosettes like the ones engraved on banknotes and passbooks.
// Each layer is one closed wave, repeated with a small turn and shrink per copy.
// The seed decides every number, so the same seed always prints the same pattern.

function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Layer = { d: string; copies: number; turn: number; shrink: number };

function wave(radius: number, lobes: number, depth: number, ripple: number) {
  const steps = lobes * 14;
  let d = '';
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = radius * (1 - depth + depth * Math.cos(lobes * a) + ripple * Math.cos(lobes * 2 * a));
    d += `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}

function layers(seed: string): Layer[] {
  const rnd = seeded(seed);
  const between = (min: number, max: number) => min + rnd() * (max - min);
  return [490, 350, 190].map((radius, i) => {
    const lobes = Math.round(between([14, 9, 6][i], [24, 16, 11][i]));
    const copies = [22, 20, 16][i];
    return {
      d: wave(radius, lobes, between(0.07, [0.13, 0.2, 0.26][i]), between(-0.04, 0.04)),
      copies,
      turn: +((360 / lobes / copies) * between(0.8, 2.2) * (rnd() > 0.5 ? 1 : -1)).toFixed(3),
      shrink: +between(0.018, 0.03).toFixed(4),
    };
  });
}

export function Rosette({ seed, colors, spin = false, className = '' }: { seed: string; colors: [string, string, string]; spin?: boolean; className?: string }) {
  const id = useId();
  return (
    <div aria-hidden className={`pointer-events-none aspect-square ${className}`}>
      <div className="relative h-full w-full">
        {layers(seed).map((l, i) => (
          <svg key={i} viewBox="-500 -500 1000 1000" className={`absolute inset-0 h-full w-full ${spin ? `spin-${i}` : ''}`} fill="none" stroke={colors[i]} strokeWidth="1">
            <defs>
              <path id={`${id}${i}`} d={l.d} vectorEffect="non-scaling-stroke" />
            </defs>
            {Array.from({ length: l.copies }, (_, k) => (
              <use key={k} href={`#${id}${i}`} transform={`rotate(${(k * l.turn).toFixed(2)}) scale(${(1 - k * l.shrink).toFixed(3)})`} />
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}
