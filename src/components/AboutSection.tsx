'use client';

import React from 'react';
import { OWNER_PROFILE } from '@/data/portfolio';
import { ArrowRightIcon } from './Icons';

interface AboutSectionProps {
  onSoundClick: () => void;
}

export default function AboutSection({ onSoundClick }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] py-16 text-[var(--section-dark-text)] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Headline + Intro */}
        <div className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2
              id="about-heading"
              className="m-0 text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.025em]"
            >
              Design with
              <br />
              intention.
            </h2>
          </div>
          <p className="m-0 max-w-[60ch] text-base leading-[1.65] text-[var(--section-dark-muted)] lg:col-span-6">
            {OWNER_PROFILE.bio}
          </p>
        </div>

        {/* Bottom Asymmetric 2 Columns */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Bottom Left: Monochrome Studio Visual + Corner Royal Blue Glow (Glow 2 of 2) */}
          <div className="relative overflow-hidden rounded-[24px] border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 z-10 h-52 w-52 rounded-full opacity-80 blur-2xl"
              style={{
                background: 'radial-gradient(circle, #2563EB 0%, #1E3A8A 46%, transparent 74%)'
              }}
            />
            <div style={{ aspectRatio: `${OWNER_PROFILE.studioFeatured.width} / ${OWNER_PROFILE.studioFeatured.height}` }} className="relative w-full">
              <img
                src={OWNER_PROFILE.studioFeatured.src}
                alt={OWNER_PROFILE.studioFeatured.alt}
                width={OWNER_PROFILE.studioFeatured.width}
                height={OWNER_PROFILE.studioFeatured.height}
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-[1.15]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[var(--section-dark-border)] px-5 py-3.5 text-xs font-semibold text-[var(--section-dark-muted)]">
              <span>Athena Featured Direction</span>
              <span className="text-[var(--accent-on-section-dark)]">Indonesia</span>
            </div>
          </div>

          {/* Bottom Right: Experience, Tools & CTA */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h3 className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[var(--accent-on-section-dark)]">
                  Experience
                </h3>
                <ul className="mt-4 divide-y divide-[var(--section-dark-border)] border-y border-[var(--section-dark-border)]">
                  {OWNER_PROFILE.experience.map((exp) => (
                    <li key={exp.organization} className="py-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <strong className="text-base font-bold text-[var(--section-dark-text)]">
                          {exp.organization}
                        </strong>
                        <span className="text-xs font-semibold text-[var(--accent-on-section-dark)]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-[var(--section-dark-muted)]">
                        {exp.role}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[var(--accent-on-section-dark)]">
                  Tools
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {OWNER_PROFILE.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--section-dark-text)]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                onClick={() => onSoundClick()}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-[var(--section-dark-border-control)] bg-[var(--section-dark-surface)] py-1.5 pl-6 pr-2 text-sm font-bold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)]"
              >
                <span>Work with Nookspace</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--royal-primary)] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </a>

              <a
                href={OWNER_PROFILE.channels.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-[var(--section-dark-muted)] underline-offset-4 hover:text-[var(--accent-on-section-dark)] hover:underline"
              >
                Behance
              </a>

              <a
                href={OWNER_PROFILE.channels.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-[var(--section-dark-muted)] underline-offset-4 hover:text-[var(--accent-on-section-dark)] hover:underline"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
