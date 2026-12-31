'use client';

import { useState } from 'react';
import { Rosette } from './Rosette';

/** The hero pattern. Visitors can print a new one; the number is the seed. */
export function HeroRosette() {
  const [serial, setSerial] = useState('292270');
  return (
    <>
      <div className="absolute -right-[42%] -top-24 -z-10 w-[95%] sm:-right-[18%] sm:w-[75%] lg:-right-[8%] lg:-top-6 lg:w-[60%]">
        <div key={serial} className="rosette-in">
          <Rosette seed={serial} spin colors={['#2f7a6c', '#b8325a', '#b07d1c']} />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setSerial(String(Math.floor(Math.random() * 1e6)).padStart(6, '0'))}
        className="group absolute bottom-6 right-5 rounded-lg bg-sheet px-4 py-2.5 text-left text-sm shadow-sheet ring-1 ring-ink/15 transition hover:ring-ink sm:right-8"
      >
        <span className="block font-bold text-ink">พิมพ์ลายใหม่</span>
        <span className="block text-muted" aria-live="polite">
          ลายหมายเลข <span className="figures font-bold text-rose">{serial}</span>
        </span>
      </button>
    </>
  );
}
