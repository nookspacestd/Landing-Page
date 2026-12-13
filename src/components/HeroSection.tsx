'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HERO_PILLARS, OWNER_PROFILE } from '@/data/portfolio';
import { ArrowRightIcon } from './Icons';

interface HeroSectionProps {
  onSoundClick: () => void;
}

export default function HeroSection({ onSoundClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden rounded-b-[24px] bg-[var(--section-dark-bg)] text-[var(--section-dark-text)] sm:rounded-b-[32px]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <p className="mb-4 text-sm font-semibold tracking-tight text-[var(--accent-on-section-dark)] sm:text-base">
              Hey, welcome to {OWNER_PROFILE.brandName}.
            </p>
            <h1
              id="hero-heading"
              className="m-0 text-[clamp(2.65rem,6vw,5.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em]"
            >
              {OWNER_PROFILE.roleHeadline}
            </h1>
            <p className="mt-5 max-w-[54ch] text-base leading-[1.6] text-[var(--section-dark-muted)] sm:text-lg">
              {OWNER_PROFILE.subHeadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#selected-projects"
                onClick={() => onSoundClick()}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-2 text-sm font-bold text-[#090B10] shadow-sm transition-transform hover:-translate-y-0.5 border border-[var(--section-dark-border)]"
              >
                <span>See the work</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--royal-primary)] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </a>

              <a
                href="#contact"
                onClick={() => onSoundClick()}
                className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--section-dark-border-control)] bg-transparent px-6 text-sm font-semibold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)] hover:bg-[var(--section-dark-surface)]"
              >
                Start a project
              </a>
            </div>
          </motion.div>

          {/* Right Portrait + Radial Royal Blue Glow (Glow 1 of 2) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-w-0 justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex w-full max-w-[390px] items-center justify-center py-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 scale-110 rounded-full opacity-90 blur-2xl"
                style={{
                  background: 'radial-gradient(circle, #2563EB 0%, #1E3A8A 44%, transparent 74%)'
                }}
              />
              <figure className="relative z-10 m-0 w-full overflow-hidden rounded-[24px] border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)]">
                <div style={{ aspectRatio: `${OWNER_PROFILE.portrait.width} / ${OWNER_PROFILE.portrait.height}` }} className="relative w-full">
                  <img
                    src={OWNER_PROFILE.portrait.src}
                    alt={OWNER_PROFILE.portrait.alt}
                    width={OWNER_PROFILE.portrait.width}
                    height={OWNER_PROFILE.portrait.height}
                    fetchPriority="high"
                    className="h-full w-full object-cover grayscale contrast-[1.15]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080B]/90 via-[#07080B]/45 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-xs font-semibold text-white">
                    <span>{OWNER_PROFILE.ownerName}</span>
                    <span className="text-[#93C5FD]">{OWNER_PROFILE.domain}</span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* Bottom Hero Pillar Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--section-dark-border)] pt-8 sm:grid-cols-3">
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.code} className="min-w-0">
              <p className="m-0 text-xs font-bold tracking-[0.06em] text-[var(--accent-on-section-dark)]">
                {pillar.code}
              </p>
              <p className="mt-1.5 text-base font-bold tracking-tight text-[var(--section-dark-text)]">
                {pillar.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
