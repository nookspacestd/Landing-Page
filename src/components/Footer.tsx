'use client';

import React from 'react';
import { OWNER_PROFILE, WHATSAPP_BASE_URL } from '@/data/portfolio';
import { BehanceIcon, InstagramIcon, MailIcon, VolumeOffIcon, VolumeOnIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export default function Footer({ soundEnabled, onToggleSound }: FooterProps) {
  return (
    <footer className="border-t border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] py-8 text-[var(--section-dark-text)]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <p className="m-0 text-sm text-[var(--section-dark-muted)]">
            &copy; 2026 {OWNER_PROFILE.brandName}. Designed with intention.
          </p>

          <button
            type="button"
            id="footer-sound-toggle"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute subtle UI click sound' : 'Enable subtle UI click sound'}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--section-dark-border-control)] bg-transparent px-4 text-xs font-semibold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)]"
          >
            {soundEnabled ? <VolumeOnIcon className="h-3.5 w-3.5 text-[var(--accent-on-section-dark)]" /> : <VolumeOffIcon className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? 'Sound on' : 'Sound off'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5" aria-label="Verified social and contact channels">
          <a
            href={OWNER_PROFILE.channels.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nookspace on Behance"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--section-dark-border-control)] text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--accent-on-section-dark)]"
          >
            <BehanceIcon className="h-4 w-4" />
          </a>

          <a
            href={OWNER_PROFILE.channels.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mustofa Affani on Instagram"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--section-dark-border-control)] text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--accent-on-section-dark)]"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--section-dark-border-control)] text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--accent-on-section-dark)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${OWNER_PROFILE.channels.email}`}
            aria-label="Send email to Nookspace"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--section-dark-border-control)] text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--accent-on-section-dark)]"
          >
            <MailIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
