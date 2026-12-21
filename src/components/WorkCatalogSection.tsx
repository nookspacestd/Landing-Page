'use client';

import React, { useMemo, useState } from 'react';
import {
  WORK_CATALOG,
  type CaseStudyItem,
  type WorkCatalogCard,
  type WorkCategory
} from '@/data/portfolio';
import {
  getMediaTypeFromUrl,
  mapCmsCategoryToWorkCategory,
  type CmsProjectRecord
} from '@/lib/supabase';
import { CheckIcon, CloseIcon, SearchIcon, ShareIcon } from './Icons';

interface WorkCatalogSectionProps {
  cmsProjects?: CmsProjectRecord[];
  onOpenCaseStudy: (id: CaseStudyItem['id'], triggerEl: HTMLElement | null) => void;
  onOpenCmsProject?: (record: CmsProjectRecord, triggerEl: HTMLElement | null) => void;
  onOpenCmsLightbox?: (record: CmsProjectRecord, triggerEl: HTMLElement | null) => void;
  onSelectSocialBrand: (brandId: string, scrollToShowcase: boolean) => void;
  onOpenPosterLightbox: (posterIndex: number, triggerEl: HTMLElement | null) => void;
  onSoundClick: () => void;
}

export default function WorkCatalogSection({
  cmsProjects = [],
  onOpenCaseStudy,
  onOpenCmsProject,
  onOpenCmsLightbox,
  onSelectSocialBrand,
  onOpenPosterLightbox,
  onSoundClick
}: WorkCatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | WorkCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareStatus, setShareStatus] = useState('');

  const combinedCatalog = useMemo(() => {
    const cmsCards: WorkCatalogCard[] = cmsProjects
      .filter((rec) => rec.show_in_work !== false)
      .map((rec) => {
        const workTab = mapCmsCategoryToWorkCategory(rec.category, rec.work_tab);
        const mediaType = getMediaTypeFromUrl(rec.image_url);
        const actionType: WorkCatalogCard['actionType'] =
          workTab === 'social' && rec.show_in_social_showcase
            ? 'social'
            : workTab === 'poster'
              ? 'poster'
              : 'case-study';

        return {
          id: `cms-${rec.id}`,
          sequence: rec.index_number || '00',
          title: rec.title,
          category: workTab,
          categoryLabel: rec.niche_label
            ? `${rec.category} · ${rec.niche_label}`
            : rec.category,
          statusLabel: rec.status || 'Completed',
          summary: rec.description || '',
          mediaType,
          src: rec.image_url,
          alt: `${rec.title} (${rec.category})`,
          width: rec.image_width || 1920,
          height: rec.image_height || 1440,
          actionType,
          targetId: rec.id,
          tags: rec.tags
        };
      });
    return [...cmsCards, ...WORK_CATALOG];
  }, [cmsProjects]);

  const filterOptions = useMemo<{ key: 'all' | WorkCategory; label: string; count: number }[]>(
    () => [
      { key: 'all', label: 'All', count: combinedCatalog.length },
      { key: 'brand', label: 'Brand Identity', count: combinedCatalog.filter((i) => i.category === 'brand').length },
      { key: 'social', label: 'Social Media', count: combinedCatalog.filter((i) => i.category === 'social').length },
      { key: 'poster', label: 'Poster Design', count: combinedCatalog.filter((i) => i.category === 'poster').length }
    ],
    [combinedCatalog]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return combinedCatalog.filter((item) => {
      const categoryMatches = activeFilter === 'all' || item.category === activeFilter;
      if (!categoryMatches) return false;
      if (!q) return true;
      const tagsText = item.tags?.join(' ') || '';
      const haystack = `${item.title} ${item.categoryLabel} ${item.statusLabel} ${item.summary} ${tagsText}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [combinedCatalog, activeFilter, searchQuery]);

  const handleShare = async (event: React.MouseEvent<HTMLButtonElement>, item: WorkCatalogCard) => {
    event.stopPropagation();
    onSoundClick();

    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}#work-${item.id}`
        : `#work-${item.id}`;

    let copied = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      const temp = document.createElement('textarea');
      temp.value = shareUrl;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.top = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      try {
        copied = document.execCommand('copy') === true;
      } catch {
        copied = false;
      }
      temp.remove();
    }

    if (copied) {
      setCopiedId(item.id);
      setShareStatus(`Link copied for ${item.title}.`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === item.id ? null : current));
      }, 1800);
    } else {
      setShareStatus(`Copy this link manually: ${shareUrl}`);
    }
  };

  const handleOpenCard = (item: WorkCatalogCard, triggerEl: HTMLElement | null) => {
    onSoundClick();
    if (item.id.startsWith('cms-')) {
      const cmsMatch = cmsProjects.find((rec) => rec.id === item.targetId);
      if (!cmsMatch) return;

      if (cmsMatch.work_tab === 'social' && cmsMatch.show_in_social_showcase) {
        onSelectSocialBrand(`cms-${cmsMatch.id}`, true);
        return;
      }
      if ((cmsMatch.work_tab === 'poster' || cmsMatch.work_tab === 'social') && onOpenCmsLightbox) {
        onOpenCmsLightbox(cmsMatch, triggerEl);
        return;
      }
      if (onOpenCmsProject) {
        onOpenCmsProject(cmsMatch, triggerEl);
      }
      return;
    }

    if (item.actionType === 'case-study') {
      onOpenCaseStudy(item.targetId, triggerEl);
    } else if (item.actionType === 'social') {
      onSelectSocialBrand(item.targetId, true);
    } else if (item.actionType === 'poster' && typeof item.posterIndex === 'number') {
      onOpenPosterLightbox(item.posterIndex, triggerEl);
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] pb-12 pt-16 text-[var(--section-dark-text)] sm:pt-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--section-dark-border)] pb-8 md:flex-row md:items-end">
          <div>
            <h2
              id="work-heading"
              className="m-0 text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.025em]"
            >
              Work
            </h2>
          </div>

          <div className="flex flex-col gap-2 md:items-end md:text-right">
            <p className="m-0 max-w-[48ch] text-sm leading-relaxed text-[var(--section-dark-muted)] sm:text-base">
              Brand identity systems, 3x3 social media campaigns, and promotional posters curated by Mustofa Affani.
            </p>
            <p className="m-0 text-sm font-bold text-[var(--accent-on-section-dark)]" aria-live="polite">
              {String(filteredItems.length).padStart(2, '0')} {filteredItems.length === 1 ? 'project' : 'projects'}
            </p>
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <label htmlFor="work-search" className="sr-only">
              Search projects by title, category, or tag
            </label>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--section-dark-muted)]" />
            <input
              id="work-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search projects or tags (Athena, Moodcha, F&B...)"
              className="h-12 w-full rounded-full border border-[var(--section-dark-border-control)] bg-[var(--section-dark-surface)] pl-11 pr-11 text-sm text-[var(--section-dark-text)] placeholder:text-[var(--section-dark-muted)] focus:border-[var(--royal-primary)] focus:outline-none"
            />
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => {
                  onSoundClick();
                  setSearchQuery('');
                }}
                aria-label="Clear search query"
                className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--section-dark-muted)] hover:text-[var(--section-dark-text)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  data-work-filter={option.key}
                  aria-pressed={isActive}
                  onClick={() => {
                    onSoundClick();
                    setActiveFilter(option.key);
                  }}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-xs font-bold tracking-tight transition-colors sm:text-sm ${
                    isActive
                      ? 'border-[var(--royal-primary)] bg-[var(--royal-primary)] text-white'
                      : 'border-[var(--section-dark-border-control)] bg-[var(--section-dark-surface)] text-[var(--section-dark-text)] hover:border-[var(--royal-primary)]'
                  }`}
                >
                  {option.label} ({option.count})
                </button>
              );
            })}
          </div>
        </div>

        <p id="work-share-status" className="sr-only" aria-live="polite">
          {shareStatus}
        </p>

        {/* Project Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div
            id="work-empty-state"
            className="mt-10 rounded-2xl border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] px-6 py-12 text-center"
          >
            <p className="m-0 text-base font-bold text-[var(--section-dark-text)]">
              No projects match &ldquo;{searchQuery.trim()}&rdquo;.
            </p>
            <p className="mt-1.5 text-sm text-[var(--section-dark-muted)]">
              Clear the search query or switch back to All to inspect every project.
            </p>
            <button
              type="button"
              id="work-reset-filters-btn"
              onClick={() => {
                onSoundClick();
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[var(--royal-primary)] px-6 text-sm font-bold text-white transition-colors hover:bg-[var(--royal-hover)]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const isCopied = copiedId === item.id;
              const useContain = item.category === 'poster' || item.category === 'social';
              return (
                <article
                  key={item.id}
                  id={`work-${item.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] transition-colors hover:border-[var(--royal-primary)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--section-dark-border)] bg-[#0B0E14]">
                    <button
                      type="button"
                      onClick={(event) => handleOpenCard(item, event.currentTarget)}
                      aria-label={`Open ${item.title} (${item.categoryLabel})`}
                      className="block h-full w-full text-left"
                    >
                      {item.mediaType === 'video' ? (
                        <video
                          src={item.src}
                          width={item.width}
                          height={item.height}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-label={item.alt}
                          className="h-full w-full bg-[#090B10] object-contain p-2"
                        />
                      ) : (
                        <img
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                            useContain ? 'bg-[#090B10] object-contain p-2' : 'object-cover'
                          }`}
                        />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(event) => void handleShare(event, item)}
                      aria-label={`Copy share link for ${item.title}`}
                      className="absolute right-3 top-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-[#07080B]/85 px-3.5 text-xs font-semibold text-white transition-colors hover:border-[var(--royal-luminous)] hover:bg-[var(--royal-primary)]"
                    >
                      {isCopied ? <CheckIcon className="h-3.5 w-3.5" /> : <ShareIcon className="h-3.5 w-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Share'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={(event) => handleOpenCard(item, event.currentTarget)}
                    className="flex flex-1 flex-col justify-between p-5 text-left"
                  >
                    <div className="w-full">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold tracking-[0.06em] text-[var(--accent-on-section-dark)]">
                          {item.sequence}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-[var(--royal-primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-on-section-dark)]">
                          {item.statusLabel}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-lg font-extrabold tracking-tight text-[var(--section-dark-text)] group-hover:text-[var(--accent-on-section-dark)]">
                        {item.title}
                      </h3>

                      {item.summary ? (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--section-dark-muted)]">
                          {item.summary}
                        </p>
                      ) : (
                        <p className="mt-2 text-sm text-[var(--section-dark-muted)]">
                          {item.categoryLabel} showcase
                        </p>
                      )}

                      {item.tags && item.tags.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {item.tags.slice(0, 3).map((tag) => (
                            <li
                              key={`${item.id}-${tag}`}
                              className="rounded-full border border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--section-dark-muted)]"
                            >
                              #{tag}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
