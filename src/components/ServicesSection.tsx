'use client';

import React from 'react';
import { SERVICES } from '@/data/portfolio';
import { ArrowRightIcon } from './Icons';

interface ServicesSectionProps {
  onSelectService: (serviceValue: string) => void;
  onSoundClick: () => void;
}

export default function ServicesSection({ onSelectService, onSoundClick }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] py-16 text-[var(--section-dark-text)] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="services-heading"
              className="m-0 text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.025em]"
            >
              What Nookspace does.
            </h2>
          </div>
          <p className="m-0 text-sm leading-relaxed text-[var(--section-dark-muted)] sm:text-base lg:col-span-5">
            Every engagement starts with your product character and commercial goal, never a recycled template. Select a service to start your brief.
          </p>
        </div>

        <div className="border-b border-[var(--section-dark-border)]">
          {SERVICES.map((service) => (
            <button
              key={service.number}
              type="button"
              onClick={() => {
                onSoundClick();
                onSelectService(service.contactServiceValue);
              }}
              className="group flex w-full flex-col gap-4 border-t border-[var(--section-dark-border)] py-7 text-left transition-colors hover:bg-[var(--section-dark-surface)] md:flex-row md:items-center md:justify-between md:px-4"
            >
              <div className="flex items-baseline gap-5 transition-transform duration-300 group-hover:translate-x-2 md:gap-8">
                <span className="text-sm font-bold tracking-wider text-[var(--section-dark-muted)] transition-colors group-hover:text-[var(--accent-on-section-dark)]">
                  {service.number}
                </span>
                <div>
                  <h3 className="m-0 text-xl font-extrabold tracking-tight text-[var(--section-dark-text)] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-[var(--section-dark-muted)]">
                    {service.description}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full border border-[var(--section-dark-border-control)] text-[var(--section-dark-text)] transition-colors group-hover:border-[var(--royal-primary)] group-hover:bg-[var(--royal-primary)] group-hover:text-white md:self-center"
              >
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
