'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SELECTED_PROJECTS, type SelectedProjectSlide } from '@/data/portfolio';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface SelectedProjectsCarouselProps {
  extraSlides?: SelectedProjectSlide[];
  onOpenProject: (slide: SelectedProjectSlide, triggerEl: HTMLElement | null) => void;
  onSoundClick: () => void;
}

export default function SelectedProjectsCarousel({
  extraSlides,
  onOpenProject,
  onSoundClick
}: SelectedProjectsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const updateViewportMode = () => {
      setIsCompact(window.innerWidth < 640);
    };
    updateViewportMode();
    window.addEventListener('resize', updateViewportMode, { passive: true });
    return () => window.removeEventListener('resize', updateViewportMode);
  }, []);

  const slides = useMemo(
    () => (extraSlides?.length ? [...extraSlides, ...SELECTED_PROJECTS] : SELECTED_PROJECTS),
    [extraSlides]
  );

  const total = slides.length;
  const safeActiveIndex = Math.min(activeIndex, total - 1);
  const activeSlide = slides[safeActiveIndex];
  const fanStepX = isCompact ? 64 : activeSlide.width > activeSlide.height ? 185 : 145;

  const step = (delta: number) => {
    onSoundClick();
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const getOffset = (idx: number) => {
    let diff = idx - safeActiveIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="selected-projects"
      aria-labelledby="selected-heading"
      className="contrast-band overflow-hidden bg-[var(--band-contrast-bg)] py-16 text-[var(--band-contrast-text)] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="m-0 text-xs font-bold uppercase tracking-[0.1em] text-[var(--royal-primary)] sm:text-sm">
              Behind the designs
            </p>
            <h2
              id="selected-heading"
              className="mt-2 text-[clamp(2.15rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.025em]"
            >
              Selected projects
            </h2>
          </div>
          <p className="m-0 max-w-[42ch] text-sm leading-relaxed text-[var(--band-contrast-muted)]">
            A focused highlight of brand identities and motion-driven social feed systems built for launch.
          </p>
        </div>

        {/* 3D Fanned Stacked Card Stage (Aspect-fitted to each image) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects showcase"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault();
              step(-1);
            } else if (event.key === 'ArrowRight') {
              event.preventDefault();
              step(1);
            }
          }}
          onPointerDown={(event) => {
            swipeStart.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerUp={(event) => {
            if (!swipeStart.current) return;
            const dx = event.clientX - swipeStart.current.x;
            const dy = event.clientY - swipeStart.current.y;
            swipeStart.current = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
              step(dx < 0 ? 1 : -1);
            }
          }}
          className="selected-carousel-stage relative mt-10 flex h-[380px] touch-pan-y select-none items-center justify-center sm:mt-12 sm:h-[470px]"
          style={{ perspective: 1200 }}
        >
          {slides.map((slide, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;
            const isActive = offset === 0;

            if (!isVisible) {
              return null;
            }

            const translateX = offset * fanStepX;
            const scale = isActive ? 1 : absOffset === 1 ? 0.87 : 0.74;
            const rotateY = offset * -10;
            const opacity = isActive ? 1 : absOffset === 1 ? 0.78 : 0.42;
            const zIndex = 30 - absOffset * 10;
            const aspectRatioValue = slide.width / slide.height;

            return (
              <motion.button
                key={slide.id}
                type="button"
                data-carousel-card={slide.id}
                aria-label={isActive ? `Open ${slide.title} (${slide.category})` : `Focus ${slide.title}`}
                onClick={(event) => {
                  if (isActive) {
                    onSoundClick();
                    onOpenProject(slide, event.currentTarget);
                  } else {
                    onSoundClick();
                    setActiveIndex(idx);
                  }
                }}
                animate={{
                  x: translateX,
                  scale,
                  rotateY,
                  opacity,
                  zIndex
                }}
                transition={{
                  duration: 0.42,
                  ease: [0.22, 1, 0.36, 1]
                }}
                style={{
                  zIndex,
                  aspectRatio: `${slide.width} / ${slide.height}`,
                  width: `min(calc(100vw - 2.5rem), 680px, calc(var(--carousel-max-h) * ${aspectRatioValue}))`
                }}
                className={`group absolute h-auto overflow-hidden rounded-[22px] border text-left transition-shadow ${
                  isActive
                    ? 'border-[#090B10]/20 shadow-[0_24px_60px_rgba(9,11,16,0.22)]'
                    : 'border-[#090B10]/10 shadow-[0_12px_30px_rgba(9,11,16,0.12)]'
                } bg-[#0B0E14]`}
              >
                {slide.coverType === 'video' ? (
                  <video
                    src={slide.coverSrc}
                    width={slide.width}
                    height={slide.height}
                    muted
                    loop
                    playsInline
                    autoPlay={isActive}
                    preload="metadata"
                    aria-label={slide.alt}
                    className="block h-full w-full bg-[#090B10] object-contain"
                  />
                ) : (
                  <img
                    src={slide.coverSrc}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className="block h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080B]/95 via-[#07080B]/65 to-transparent sm:h-32"
                />

                <div className="absolute inset-x-0 bottom-0 p-3.5 text-white sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-[#07080B]/70 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#93C5FD]">
                      {slide.status}
                    </span>
                    <span className="text-xs font-semibold text-white/80">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-white sm:mt-2 sm:text-2xl">
                    {slide.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-white/80">
                    {slide.category}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Navigation & Open CTA */}
        <div className="mt-8 flex flex-col items-center gap-5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              id="carousel-prev-btn"
              onClick={() => step(-1)}
              aria-label="Previous selected project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--band-contrast-border-control)] bg-[var(--band-contrast-surface)] text-[var(--band-contrast-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--royal-primary)]"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>

            <p
              id="carousel-indicator"
              aria-live="polite"
              className="m-0 min-w-[170px] text-center text-sm font-bold tracking-tight text-[var(--band-contrast-text)]"
            >
              {String(safeActiveIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} &middot; {activeSlide.title}
            </p>

            <button
              type="button"
              id="carousel-next-btn"
              onClick={() => step(1)}
              aria-label="Next selected project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--royal-primary)] bg-[var(--band-contrast-surface)] text-[var(--royal-primary)] transition-colors hover:bg-[var(--royal-primary)] hover:text-white"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>

          <button
            ref={openBtnRef}
            type="button"
            id="carousel-open-project-btn"
            onClick={(event) => {
              onSoundClick();
              onOpenProject(activeSlide, event.currentTarget);
            }}
            className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-[var(--band-contrast-border)] bg-[var(--band-contrast-surface)] py-1.5 pl-6 pr-2 text-sm font-bold text-[var(--band-contrast-text)] shadow-sm transition-all hover:border-[var(--royal-primary)]"
          >
            <span>Open {activeSlide.title}</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--royal-primary)] text-white transition-transform group-hover:translate-x-0.5">
              <ArrowRightIcon className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
