'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  SOCIAL_BRANDS,
  type SocialBrandItem,
  type SocialMediaAsset
} from '@/data/portfolio';
import { PauseIcon, PlayIcon } from './Icons';

export interface LightboxSlide {
  type: 'image' | 'video';
  src: string;
  title: string;
  alt: string;
  meta: string;
  width: number;
  height: number;
}

interface SocialFeedShowcaseProps {
  activeBrandId: SocialBrandItem['id'];
  onSelectBrand: (brandId: SocialBrandItem['id']) => void;
  onOpenLightbox: (items: LightboxSlide[], startIndex: number, triggerEl: HTMLElement | null) => void;
  isLightboxOpen: boolean;
  onSoundClick: () => void;
}

const BRAND_KEYS: SocialBrandItem['id'][] = ['moodcha', 'maki-maki', 'amber', 'roast-and-rune'];

function toLightboxSlide(asset: SocialMediaAsset): LightboxSlide {
  return {
    type: asset.type,
    src: asset.src,
    title: asset.title,
    alt: asset.alt,
    meta: asset.meta,
    width: asset.width,
    height: asset.height
  };
}

export default function SocialFeedShowcase({
  activeBrandId,
  onSelectBrand,
  onOpenLightbox,
  isLightboxOpen,
  onSoundClick
}: SocialFeedShowcaseProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [motionPaused, setMotionPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const brand = SOCIAL_BRANDS[activeBrandId];
  const hasMotion =
    brand.phonePreview.type === 'video' || brand.posts.some((post) => post.type === 'video');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMotionPaused(true);
    }
  }, []);

  useEffect(() => {
    const panelEl = panelRef.current;
    if (!panelEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === panelEl) {
            setIsVisible(entry.isIntersecting);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(panelEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const panelEl = panelRef.current;
    if (!panelEl) return;

    const videos = Array.from(panelEl.querySelectorAll('video'));
    const shouldPlay = !motionPaused && isVisible && !isLightboxOpen;

    videos.forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      if (shouldPlay) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeBrandId, motionPaused, isVisible, isLightboxOpen]);

  const brandLightboxList: LightboxSlide[] = [
    toLightboxSlide(brand.phonePreview),
    ...brand.posts.map(toLightboxSlide)
  ];

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (index + 1) % BRAND_KEYS.length;
    else if (event.key === 'ArrowLeft') nextIdx = (index - 1 + BRAND_KEYS.length) % BRAND_KEYS.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = BRAND_KEYS.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const nextKey = BRAND_KEYS[nextIdx];
      onSoundClick();
      onSelectBrand(nextKey);
      tabRefs.current[nextKey]?.focus();
    }
  };

  return (
    <div
      id="social-showcase"
      className="bg-[var(--section-dark-bg)] pb-16 pt-8 text-[var(--section-dark-text)] sm:pb-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--section-dark-border)] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[var(--accent-on-section-dark)]">
                Interactive Feed Systems
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Social Media 3x3 Preview
              </h3>
            </div>
            <p className="m-0 max-w-[46ch] text-sm text-[var(--section-dark-muted)]">
              Switch brands to inspect phone screen framing and full 3x3 Instagram feed consistency. Tap any tile to enlarge.
            </p>
          </div>

          {/* Accessible Brand Tabs */}
          <div
            role="tablist"
            aria-label="Choose a social media brand"
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {BRAND_KEYS.map((key, index) => {
              const item = SOCIAL_BRANDS[key];
              const isSelected = key === activeBrandId;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabRefs.current[key] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`social-tab-${key}`}
                  aria-selected={isSelected}
                  aria-controls="social-showcase-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => {
                    onSoundClick();
                    onSelectBrand(key);
                  }}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-left text-xs font-bold transition-colors sm:text-sm ${
                    isSelected
                      ? 'border-[var(--royal-primary)] bg-[var(--royal-primary)] text-white'
                      : 'border-[var(--section-dark-border-control)] bg-transparent text-[var(--section-dark-text)] hover:border-[var(--royal-primary)]'
                  }`}
                >
                  <span>{item.title}</span>
                  <span className={`text-[11px] font-medium ${isSelected ? 'text-white/85' : 'text-[var(--section-dark-muted)]'}`}>
                    {item.kicker.split(' / ')[1]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Social Panel */}
          <div
            ref={panelRef}
            id="social-showcase-panel"
            role="tabpanel"
            aria-labelledby={`social-tab-${activeBrandId}`}
            tabIndex={0}
            className="mt-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="m-0 text-xs font-bold uppercase tracking-[0.06em] text-[var(--accent-on-section-dark)]">
                  {brand.kicker}
                </p>
                <h4 className="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">
                  {brand.title}
                </h4>
              </div>

              {hasMotion && (
                <button
                  type="button"
                  id="social-motion-toggle-btn"
                  aria-pressed={motionPaused}
                  onClick={() => {
                    onSoundClick();
                    setMotionPaused((prev) => !prev);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--section-dark-border-control)] px-4 text-xs font-bold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)]"
                >
                  {motionPaused ? <PlayIcon className="h-3.5 w-3.5" /> : <PauseIcon className="h-3.5 w-3.5" />}
                  <span>{motionPaused ? 'Play motion' : 'Pause motion'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Phone Frame Preview (3:4 zero crop) */}
              <div className="mx-auto w-full max-w-[320px] lg:col-span-4 lg:max-w-none">
                <div className="rounded-[28px] border-2 border-[var(--section-dark-border)] bg-[#090B10] p-3 shadow-lg">
                  <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-white/20" aria-hidden="true" />
                  <button
                    type="button"
                    id="social-phone-preview-btn"
                    onClick={(event) => {
                      onSoundClick();
                      onOpenLightbox(brandLightboxList, 0, event.currentTarget);
                    }}
                    aria-label={`Enlarge ${brand.title} phone screen preview`}
                    className="relative block w-full overflow-hidden rounded-[18px] bg-[#07080B]"
                    style={{ aspectRatio: '3 / 4' }}
                  >
                    {brand.phonePreview.type === 'video' ? (
                      <>
                        <video
                          key={brand.phonePreview.src}
                          src={brand.phonePreview.src}
                          width={brand.phonePreview.width}
                          height={brand.phonePreview.height}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-label={brand.phonePreview.alt}
                          className="h-full w-full object-contain"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-2.5 top-2.5 rounded-md bg-[#07080B]/85 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white"
                        >
                          MP4
                        </span>
                      </>
                    ) : (
                      <img
                        src={brand.phonePreview.src}
                        alt={brand.phonePreview.alt}
                        width={brand.phonePreview.width}
                        height={brand.phonePreview.height}
                        className="h-full w-full object-contain"
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* 3 x 3 Instagram Grid (3:4 zero crop) */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                  {brand.posts.map((post, idx) => (
                    <button
                      key={`${brand.id}-${post.fileLabel}`}
                      type="button"
                      onClick={(event) => {
                        onSoundClick();
                        onOpenLightbox(brandLightboxList, idx + 1, event.currentTarget);
                      }}
                      aria-label={`Open ${post.title}`}
                      className="group relative overflow-hidden rounded-xl border border-[var(--section-dark-border)] bg-[#090B10] transition-colors hover:border-[var(--royal-primary)]"
                      style={{ aspectRatio: '3 / 4' }}
                    >
                      {post.type === 'video' ? (
                        <>
                          <video
                            key={post.src}
                            src={post.src}
                            width={post.width}
                            height={post.height}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            aria-label={post.alt}
                            className="h-full w-full object-contain"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute right-2 top-2 rounded-md bg-[#07080B]/85 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white"
                          >
                            MP4
                          </span>
                        </>
                      ) : (
                        <img
                          src={post.src}
                          alt={post.alt}
                          width={post.width}
                          height={post.height}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
