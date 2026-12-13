'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';
import type { LightboxSlide } from './SocialFeedShowcase';

interface LightboxModalProps {
  items: LightboxSlide[];
  currentIndex: number;
  isOpen: boolean;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
  onSoundClick: () => void;
}

export default function LightboxModal({
  items,
  currentIndex,
  isOpen,
  onChangeIndex,
  onClose,
  onSoundClick
}: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number; t: number } | null>(null);

  const current = items[currentIndex] || null;
  const total = items.length;

  const step = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      onSoundClick();
      onChangeIndex((currentIndex + delta + total) % total);
    },
    [currentIndex, total, onChangeIndex, onSoundClick]
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && document.activeElement !== videoRef.current) {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight' && document.activeElement !== videoRef.current) {
        event.preventDefault();
        step(1);
      } else if (event.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, step]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          key="lightbox-overlay"
          id="lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onSoundClick();
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080B]/92 p-3 sm:p-6"
        >
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[92vh] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0F1219] text-[#F8FAFC] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/12 px-5 py-4">
              <div className="min-w-0">
                <h2 id="lightbox-modal-title" className="truncate text-lg font-extrabold tracking-tight sm:text-xl">
                  {current.title}
                </h2>
                <p className="mt-0.5 truncate text-xs text-[#94A3B8]">{current.meta}</p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                id="close-lightbox-modal-btn"
                onClick={() => {
                  onSoundClick();
                  onClose();
                }}
                aria-label="Close artwork preview"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-white/30 px-4 text-xs font-bold text-white transition-colors hover:border-[var(--royal-luminous)]"
              >
                <CloseIcon className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>

            <div
              className="flex flex-1 items-center justify-center overflow-hidden bg-[#07080B] p-4"
              onTouchStart={(event) => {
                if (total <= 1 || event.touches.length !== 1) return;
                const touch = event.touches[0];
                swipeStart.current = { x: touch.clientX, y: touch.clientY, t: Date.now() };
              }}
              onTouchEnd={(event) => {
                if (!swipeStart.current || event.changedTouches.length !== 1) return;
                const touch = event.changedTouches[0];
                const dx = touch.clientX - swipeStart.current.x;
                const dy = touch.clientY - swipeStart.current.y;
                const elapsed = Date.now() - swipeStart.current.t;
                swipeStart.current = null;
                if (elapsed < 600 && Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
                  step(dx < 0 ? 1 : -1);
                }
              }}
            >
              {current.type === 'video' ? (
                <video
                  ref={videoRef}
                  key={current.src}
                  src={current.src}
                  controls
                  muted
                  playsInline
                  loop
                  preload="metadata"
                  aria-label={current.alt}
                  className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain"
                />
              ) : (
                <img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain"
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/12 px-5 py-3.5">
              <button
                type="button"
                id="lightbox-prev-btn"
                disabled={total <= 1}
                onClick={() => step(-1)}
                aria-label="Previous artwork"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 px-4 text-xs font-bold text-white transition-colors hover:border-[var(--royal-luminous)]"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <span id="lightbox-counter" className="text-xs font-bold tracking-wide text-[#94A3B8]">
                {currentIndex + 1} / {total}
              </span>

              <button
                type="button"
                id="lightbox-next-btn"
                disabled={total <= 1}
                onClick={() => step(1)}
                aria-label="Next artwork"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 px-4 text-xs font-bold text-white transition-colors hover:border-[var(--royal-luminous)]"
              >
                <span>Next</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
