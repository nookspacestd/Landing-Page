'use client';

import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CaseStudyItem } from '@/data/portfolio';
import { CloseIcon } from './Icons';

interface CaseStudyModalProps {
  project: CaseStudyItem | null;
  onClose: () => void;
  onSoundClick: () => void;
}

export default function CaseStudyModal({ project, onClose, onSoundClick }: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          id="case-study-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080B]/85 p-3 sm:p-6"
        >
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.21, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[90vh] w-full max-w-[980px] flex-col overflow-hidden rounded-2xl border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] text-[var(--section-dark-text)] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--section-dark-border)] px-5 py-4 sm:px-7">
              <div>
                <p className="m-0 text-xs font-bold uppercase tracking-[0.06em] text-[var(--accent-on-section-dark)]">
                  {project.kicker}
                </p>
                <h2 id="case-modal-title" className="mt-1 text-2xl font-extrabold tracking-tight">
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                id="close-case-modal-btn"
                onClick={() => {
                  onSoundClick();
                  onClose();
                }}
                aria-label={`Close ${project.title} case study`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--section-dark-border-control)] px-4 text-xs font-bold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)]"
              >
                <CloseIcon className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {project.summary && (
                <p className="m-0 max-w-[70ch] text-sm leading-relaxed text-[var(--section-dark-muted)] sm:text-base">
                  {project.summary}
                </p>
              )}

              {project.deliverables.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--section-dark-text)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {/* Zero-gap seamless vertical stack */}
              <div className="modal-gallery-seamless mt-6">
                {project.gallery.map((artboard, idx) => (
                  <div key={`${project.id}-${artboard.code}`} className="seamless-item">
                    <img
                      src={artboard.src}
                      alt={`${project.title} - ${artboard.label}`}
                      width={artboard.width}
                      height={artboard.height}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
