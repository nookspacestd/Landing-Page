import React from 'react';
import { MARQUEE_ITEMS } from '@/data/portfolio';

export default function MarqueeTicker() {
  const renderItems = (prefix: string) =>
    [0, 1].flatMap((repeatIdx) =>
      MARQUEE_ITEMS.map((label, idx) => (
        <span
          key={`${prefix}-${repeatIdx}-${idx}`}
          className="inline-flex items-center gap-6 px-6 text-sm font-bold tracking-tight text-[var(--band-contrast-text)] sm:text-base"
        >
          <span>{label}</span>
          <span aria-hidden="true" className="text-[var(--royal-primary)]">
            &#10022;
          </span>
        </span>
      ))
    );

  return (
    <div className="contrast-band relative flex min-h-[60px] items-center border-b border-[var(--band-contrast-border)] bg-[var(--band-contrast-bg)]">
      <div className="marquee-viewport w-full overflow-hidden">
        <div className="marquee-track">
          <div className="flex shrink-0 items-center">{renderItems('a')}</div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {renderItems('b')}
          </div>
        </div>
      </div>
    </div>
  );
}
