'use client';

import React, { useState } from 'react';
import { MARQUEE_ITEMS } from '@/data/portfolio';
import { PauseIcon, PlayIcon } from './Icons';

export default function MarqueeTicker() {
  const [paused, setPaused] = useState(false);

  const renderGroup = (prefix: string) =>
    MARQUEE_ITEMS.map((label, idx) => (
      <span key={`${prefix}-${idx}`} className="inline-flex items-center gap-6 px-6 text-sm font-bold tracking-tight text-[var(--band-contrast-text)] sm:text-base">
        <span>{label}</span>
        <span aria-hidden="true" className="text-[var(--royal-primary)]">
          &#10022;
        </span>
      </span>
    ));

  return (
    <div className="contrast-band relative flex min-h-[60px] items-center border-b border-[var(--band-contrast-border)] bg-[var(--band-contrast-bg)]">
      <div className="marquee-viewport flex-1 overflow-hidden">
        <div className={`marquee-track${paused ? ' is-paused' : ''}`}>
          <div className="flex items-center">{renderGroup('a')}</div>
          <div className="flex items-center" aria-hidden="true">
            {renderGroup('b')}
          </div>
        </div>
      </div>

      <button
        type="button"
        id="marquee-motion-toggle"
        onClick={() => setPaused((prev) => !prev)}
        aria-pressed={paused}
        aria-label={paused ? 'Play scrolling capability marquee' : 'Pause scrolling capability marquee'}
        className="mr-3 inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--band-contrast-border-control)] bg-[var(--band-contrast-surface)] px-3.5 text-xs font-semibold text-[var(--band-contrast-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--royal-primary)] sm:mr-6"
      >
        {paused ? <PlayIcon className="h-3.5 w-3.5" /> : <PauseIcon className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">{paused ? 'Play' : 'Pause'}</span>
      </button>
    </div>
  );
}
