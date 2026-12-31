'use client';

import { useEffect, useState } from 'react';

type YearMonth = [year: number, month: number];

/** Whole months from start to end, counting both the first and the last month. */
export function monthsBetween(start: YearMonth, end?: YearMonth) {
  const now = new Date();
  const [y, m] = end ?? [now.getFullYear(), now.getMonth() + 1];
  return (y - start[0]) * 12 + (m - start[1]) + 1;
}

/** Total of several periods. An open period keeps growing after the site is built. */
export function Tenure({ periods, sign = '' }: { periods: { start: YearMonth; end?: YearMonth }[]; sign?: string }) {
  const total = () => periods.reduce((sum, p) => sum + monthsBetween(p.start, p.end), 0);
  const [months, setMonths] = useState(total);
  useEffect(() => setMonths(total()), []); // eslint-disable-line react-hooks/exhaustive-deps
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return (
    <span suppressHydrationWarning className="whitespace-nowrap">
      {sign}
      {years > 0 && (
        <>
          <span className="figures">{years}</span> ปี{rest > 0 && ' '}
        </>
      )}
      {rest > 0 && (
        <>
          <span className="figures">{rest}</span> เดือน
        </>
      )}
    </span>
  );
}
