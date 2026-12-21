'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  BRAND_CASE_STUDIES,
  POSTERS,
  type CaseStudyItem,
  type SelectedProjectSlide,
  type SocialBrandItem
} from '@/data/portfolio';
import {
  cmsRecordToCaseStudy,
  cmsRecordToLightboxSlides,
  cmsRecordToSocialBrand,
  fetchPublishedProjects,
  getMediaTypeFromUrl,
  type CmsProjectRecord
} from '@/lib/supabase';
import { playUiClick } from '@/lib/sound';
import Navbar, { type NavSectionId } from './Navbar';
import HeroSection from './HeroSection';
import MarqueeTicker from './MarqueeTicker';
import SelectedProjectsCarousel from './SelectedProjectsCarousel';
import WorkCatalogSection from './WorkCatalogSection';
import SocialFeedShowcase, { type LightboxSlide } from './SocialFeedShowcase';
import ServicesSection from './ServicesSection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import CaseStudyModal from './CaseStudyModal';
import LightboxModal from './LightboxModal';

const SECTION_ORDER: NavSectionId[] = ['home', 'work', 'services', 'about', 'contact'];

export default function PortfolioApp() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeSocialBrand, setActiveSocialBrand] = useState<string>('moodcha');
  const [selectedService, setSelectedService] = useState('Brand Identity');

  const [cmsProjects, setCmsProjects] = useState<CmsProjectRecord[]>([]);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyItem | null>(null);
  const lastCaseTriggerRef = useRef<HTMLElement | null>(null);

  const [lightboxState, setLightboxState] = useState<{
    items: LightboxSlide[];
    index: number;
    isOpen: boolean;
  }>({
    items: [],
    index: 0,
    isOpen: false
  });
  const lastLightboxTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'light' || current === 'dark') {
        setTheme(current);
      }
    } catch {
      // Ignore theme read failures
    }
  }, []);

  useEffect(() => {
    let active = true;
    void fetchPublishedProjects().then((records) => {
      if (active && records.length) {
        setCmsProjects(records);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const cmsSocialBrands = useMemo<SocialBrandItem[]>(
    () =>
      cmsProjects
        .filter((rec) => rec.show_in_social_showcase)
        .map(cmsRecordToSocialBrand),
    [cmsProjects]
  );

  const cmsCarouselSlides = useMemo<SelectedProjectSlide[]>(
    () =>
      cmsProjects
        .filter((rec) => rec.featured)
        .map((rec) => ({
          id: `cms-${rec.id}`,
          title: rec.title,
          category: rec.niche_label ? `${rec.category} · ${rec.niche_label}` : rec.category,
          status: rec.status || 'Completed',
          coverSrc: rec.image_url,
          coverType: getMediaTypeFromUrl(rec.image_url),
          width: rec.image_width || 1920,
          height: rec.image_height || 1440,
          alt: `${rec.title} (${rec.category})`,
          actionType:
            rec.work_tab === 'social' && rec.show_in_social_showcase
              ? 'social'
              : 'case-study',
          targetId: rec.id
        })),
    [cmsProjects]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('nookspace-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const triggerClickSound = useCallback(() => {
    playUiClick(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const syncActiveSection = () => {
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollTop < 90) {
        setActiveSection('home');
        return;
      }
      if (window.innerHeight + scrollTop >= docHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const marker = window.innerHeight * 0.34;
      let current: NavSectionId = 'home';
      SECTION_ORDER.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        syncActiveSection();
        ticking = false;
      });
    };

    syncActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openCaseStudy = useCallback((id: CaseStudyItem['id'], triggerEl: HTMLElement | null) => {
    lastCaseTriggerRef.current = triggerEl;
    setActiveCaseStudy(BRAND_CASE_STUDIES[id] || null);
  }, []);

  const openCmsCaseStudy = useCallback((record: CmsProjectRecord, triggerEl: HTMLElement | null) => {
    lastCaseTriggerRef.current = triggerEl;
    setActiveCaseStudy(cmsRecordToCaseStudy(record));
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveCaseStudy(null);
    const trigger = lastCaseTriggerRef.current;
    lastCaseTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      window.setTimeout(() => trigger.focus(), 40);
    }
  }, []);

  const handleSelectSocialBrand = useCallback((brandId: string, scrollToShowcase: boolean) => {
    setActiveSocialBrand(brandId);
    if (scrollToShowcase) {
      const showcaseEl = document.getElementById('social-showcase');
      if (showcaseEl) {
        showcaseEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  const openLightbox = useCallback((items: LightboxSlide[], startIndex: number, triggerEl: HTMLElement | null) => {
    lastLightboxTriggerRef.current = triggerEl;
    setLightboxState({
      items,
      index: Math.max(0, Math.min(startIndex, items.length - 1)),
      isOpen: true
    });
  }, []);

  const openCmsLightbox = useCallback(
    (record: CmsProjectRecord, triggerEl: HTMLElement | null) => {
      openLightbox(cmsRecordToLightboxSlides(record), 0, triggerEl);
    },
    [openLightbox]
  );

  const handleOpenSelectedProject = useCallback(
    (slide: SelectedProjectSlide, triggerEl: HTMLElement | null) => {
      if (slide.id.startsWith('cms-')) {
        const cmsMatch = cmsProjects.find((rec) => rec.id === slide.targetId);
        if (!cmsMatch) return;

        if (cmsMatch.work_tab === 'social' && cmsMatch.show_in_social_showcase) {
          handleSelectSocialBrand(`cms-${cmsMatch.id}`, true);
        } else if (cmsMatch.work_tab === 'poster' || cmsMatch.work_tab === 'social') {
          openCmsLightbox(cmsMatch, triggerEl);
        } else {
          openCmsCaseStudy(cmsMatch, triggerEl);
        }
        return;
      }

      if (slide.actionType === 'case-study') {
        openCaseStudy(slide.targetId, triggerEl);
      } else {
        handleSelectSocialBrand(slide.targetId, true);
      }
    },
    [cmsProjects, openCaseStudy, openCmsCaseStudy, openCmsLightbox, handleSelectSocialBrand]
  );

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
    const trigger = lastLightboxTriggerRef.current;
    lastLightboxTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      window.setTimeout(() => trigger.focus(), 40);
    }
  }, []);

  const openPosterLightbox = useCallback(
    (posterIndex: number, triggerEl: HTMLElement | null) => {
      const slides: LightboxSlide[] = POSTERS.map((poster) => ({
        type: 'image',
        src: poster.src,
        title: poster.title,
        alt: poster.alt,
        meta: poster.meta,
        width: poster.width,
        height: poster.height
      }));
      openLightbox(slides, posterIndex, triggerEl);
    },
    [openLightbox]
  );

  const handleSelectService = useCallback((serviceValue: string) => {
    setSelectedService(serviceValue);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSoundClick={triggerClickSound}
      />

      <main id="main-content">
        <HeroSection onSoundClick={triggerClickSound} />
        <MarqueeTicker />
        <SelectedProjectsCarousel
          extraSlides={cmsCarouselSlides}
          onOpenProject={handleOpenSelectedProject}
          onSoundClick={triggerClickSound}
        />
        <WorkCatalogSection
          cmsProjects={cmsProjects}
          onOpenCaseStudy={openCaseStudy}
          onOpenCmsProject={openCmsCaseStudy}
          onOpenCmsLightbox={openCmsLightbox}
          onSelectSocialBrand={handleSelectSocialBrand}
          onOpenPosterLightbox={openPosterLightbox}
          onSoundClick={triggerClickSound}
        />
        <SocialFeedShowcase
          activeBrandId={activeSocialBrand}
          extraBrands={cmsSocialBrands}
          onSelectBrand={(brandId) => handleSelectSocialBrand(brandId, false)}
          onOpenLightbox={openLightbox}
          isLightboxOpen={lightboxState.isOpen}
          onSoundClick={triggerClickSound}
        />
        <ServicesSection
          onSelectService={handleSelectService}
          onSoundClick={triggerClickSound}
        />
        <AboutSection onSoundClick={triggerClickSound} />
        <ContactSection
          selectedService={selectedService}
          onSoundClick={triggerClickSound}
        />
      </main>

      <Footer
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          const next = !soundEnabled;
          setSoundEnabled(next);
          if (next) playUiClick(true);
        }}
      />

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={closeCaseStudy}
        onSoundClick={triggerClickSound}
      />

      <LightboxModal
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        isOpen={lightboxState.isOpen}
        onChangeIndex={(nextIndex) => setLightboxState((prev) => ({ ...prev, index: nextIndex }))}
        onClose={closeLightbox}
        onSoundClick={triggerClickSound}
      />
    </MotionConfig>
  );
}
