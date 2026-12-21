'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  CMS_PROJECT_SELECT_COLUMNS,
  getMediaTypeFromUrl,
  getSupabaseClient,
  isSupabaseConfigured,
  normalizeCmsRecord,
  PORTFOLIO_BUCKET,
  type CmsGalleryMediaItem,
  type CmsPosterSubCategory,
  type CmsProjectRecord,
  type CmsWorkTab
} from '@/lib/supabase';
import {
  compareNaturalFilenames,
  formatBytes,
  preparePortfolioMediaFile,
  type PreparedMediaAsset
} from '@/lib/webp';
import { ArrowLeftIcon, CheckIcon, CloseIcon } from './Icons';

const WORK_TAB_OPTIONS: {
  key: CmsWorkTab;
  label: string;
  defaultCategory: string;
  coverLabel: string;
  coverHint: string;
  galleryLabel: string;
  galleryHint: string;
  presetTags: string[];
}[] = [
  {
    key: 'brand',
    label: 'Brand Identity',
    defaultCategory: 'Brand Identity',
    coverLabel: 'Cover Artwork (Auto-WebP or MP4)',
    coverHint: 'Displayed on Work card and Selected Projects carousel.',
    galleryLabel: 'Case Study Artboards (01 - 24)',
    galleryHint: 'Select multiple artboards at once. Sorted naturally by filename; displayed seamlessly in Case Study modal.',
    presetTags: ['Logo & Mark', 'Packaging', 'Brand Guidelines', 'Stationery', 'Signage', 'Apparel']
  },
  {
    key: 'social',
    label: 'Social Media',
    defaultCategory: 'Social Media',
    coverLabel: 'Phone Frame Preview (3:4 Auto-WebP or MP4)',
    coverHint: 'Displayed inside the Phone Screen frame and Work/Carousel card.',
    galleryLabel: '3x3 Social Feed Tiles (Posts 01 - 09+)',
    galleryHint: 'Upload up to 24 feed posts (WebP or MP4 motion). Automatically ordered naturally by filename.',
    presetTags: ['3x3 Feed', 'Instagram', 'Motion MP4', 'F&B', 'Bakery', 'Campaign', 'Packaging']
  },
  {
    key: 'poster',
    label: 'Poster Design',
    defaultCategory: 'Poster Design',
    coverLabel: 'Poster Artwork (Auto-WebP)',
    coverHint: 'Displayed in Work Poster tab and opens directly in full-screen Lightbox.',
    galleryLabel: 'Optional Detail Variants',
    galleryHint: 'Add optional close-ups or alternate poster crops to browse inside Lightbox.',
    presetTags: ['Promo & F&B', 'Cinematic', 'Event', 'Key Visual', 'Tournament', 'Typography']
  }
];

const STATUS_OPTIONS = ['Completed', 'In development'];
const POSTER_SUBCATEGORIES: { key: CmsPosterSubCategory; label: string }[] = [
  { key: 'promo', label: 'Promo & F&B' },
  { key: 'cinematic', label: 'Cinematic & Event' }
];
const MAX_TAGS = 12;
const MAX_GALLERY_ITEMS = 24;

interface DraftGalleryItem {
  localId: string;
  type: 'image' | 'video';
  previewUrl: string;
  label: string;
  width: number;
  height: number;
  file?: File;
  outputSize?: number;
  originalSize?: number;
  savingsPercent?: number;
  existingUrl?: string;
  existingStoragePath?: string;
}

function isAdminUser(user: User | null): boolean {
  return user?.app_metadata?.role === 'admin';
}

function slugifyTitle(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'project'
  );
}

function getNextIndexNumber(records: CmsProjectRecord[]): string {
  const numericIndices = records
    .map((r) => parseInt(r.index_number, 10))
    .filter((n) => Number.isFinite(n) && n > 0);
  const next = numericIndices.length ? Math.max(...numericIndices) + 1 : 1;
  return String(next).padStart(2, '0');
}

function getTabConfig(tab: CmsWorkTab) {
  return WORK_TAB_OPTIONS.find((opt) => opt.key === tab) || WORK_TAB_OPTIONS[0];
}

export default function AdminDashboard() {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(!configured);
  const isAdmin = isAdminUser(user);

  // Login gate state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Records state
  const [records, setRecords] = useState<CmsProjectRecord[]>([]);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [recordsError, setRecordsError] = useState('');
  const [recordsFilter, setRecordsFilter] = useState<'all' | CmsWorkTab>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Edit mode tracking
  const [editingRecord, setEditingRecord] = useState<CmsProjectRecord | null>(null);

  // Form metadata state
  const [workTab, setWorkTab] = useState<CmsWorkTab>('brand');
  const [indexNumber, setIndexNumber] = useState('01');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Brand Identity');
  const [nicheLabel, setNicheLabel] = useState('');
  const [posterSubCategory, setPosterSubCategory] = useState<CmsPosterSubCategory>('promo');
  const [status, setStatus] = useState('Completed');
  const [description, setDescription] = useState('');

  // Placement toggles ("pilih bakal masuk tab mana")
  const [featured, setFeatured] = useState(true);
  const [showInWork, setShowInWork] = useState(true);
  const [showInSocialShowcase, setShowInSocialShowcase] = useState(false);

  // Tags state
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  // Primary media state
  const [convertingPrimary, setConvertingPrimary] = useState(false);
  const [primaryMedia, setPrimaryMedia] = useState<PreparedMediaAsset | null>(null);
  const [primaryError, setPrimaryError] = useState('');

  // Multi-file gallery / social 3x3 grid state
  const [convertingGallery, setConvertingGallery] = useState(false);
  const [galleryProgress, setGalleryProgress] = useState('');
  const [galleryItems, setGalleryItems] = useState<DraftGalleryItem[]>([]);
  const [galleryError, setGalleryError] = useState('');

  const [publishing, setPublishing] = useState(false);
  const [publishFeedback, setPublishFeedback] = useState<{ message: string; isError: boolean }>({
    message: '',
    isError: false
  });

  const primaryInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const tabConfig = getTabConfig(workTab);

  const revokeObjectUrl = useCallback((url?: string | null) => {
    if (url && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }, []);

  useEffect(() => {
    return () => {
      revokeObjectUrl(primaryMedia?.previewUrl);
      galleryItems.forEach((item) => {
        if (item.file) revokeObjectUrl(item.previewUrl);
      });
    };
  }, [primaryMedia, galleryItems, revokeObjectUrl]);

  const loadRecords = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) return;
    setLoadingRecords(true);
    setRecordsError('');

    try {
      const { data, error } = await client
        .from('projects')
        .select(CMS_PROJECT_SELECT_COLUMNS)
        .order('index_number', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) {
        setRecordsError(error.message || 'Failed to load database records.');
        return;
      }

      const list = (data || []).map((row) => normalizeCmsRecord(row as CmsProjectRecord));
      setRecords(list);
      if (!editingRecord) {
        setIndexNumber(getNextIndexNumber(list));
      }
    } catch {
      setRecordsError('Network error while connecting to Supabase.');
    } finally {
      setLoadingRecords(false);
    }
  }, [editingRecord]);

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) {
      setAuthChecked(true);
      return;
    }

    let mounted = true;
    const verifyAndSyncUser = () => {
      void client.auth.getUser().then(({ data, error }) => {
        if (!mounted) return;
        const verifiedUser = error ? null : data.user;
        setUser(verifiedUser);
        setAuthChecked(true);
        if (isAdminUser(verifiedUser)) {
          void loadRecords();
        } else {
          setRecords([]);
        }
      });
    };

    verifyAndSyncUser();

    const {
      data: { subscription }
    } = client.auth.onAuthStateChange((event, nextSession) => {
      if (event === 'SIGNED_OUT' || !nextSession) {
        setUser(null);
        setRecords([]);
        return;
      }
      setTimeout(verifyAndSyncUser, 0);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadRecords]);

  const resetFormToCreate = useCallback(
    (nextRecords: CmsProjectRecord[] = records, nextTab: CmsWorkTab = 'brand') => {
      setEditingRecord(null);
      setWorkTab(nextTab);
      setIndexNumber(getNextIndexNumber(nextRecords));
      setTitle('');
      setCategory(getTabConfig(nextTab).defaultCategory);
      setNicheLabel('');
      setPosterSubCategory('promo');
      setStatus('Completed');
      setDescription('');
      setFeatured(nextTab !== 'poster');
      setShowInWork(true);
      setShowInSocialShowcase(nextTab === 'social');
      setTags([]);
      setTagInput('');
      setPrimaryMedia((prev) => {
        revokeObjectUrl(prev?.previewUrl);
        return null;
      });
      setGalleryItems((prev) => {
        prev.forEach((item) => {
          if (item.file) revokeObjectUrl(item.previewUrl);
        });
        return [];
      });
      setPrimaryError('');
      setGalleryError('');
      if (primaryInputRef.current) primaryInputRef.current.value = '';
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    },
    [records, revokeObjectUrl]
  );

  const handleSelectWorkTab = (nextTab: CmsWorkTab) => {
    setWorkTab(nextTab);
    const nextConfig = getTabConfig(nextTab);
    if (
      !category.trim() ||
      WORK_TAB_OPTIONS.some((opt) => opt.defaultCategory.toLowerCase() === category.trim().toLowerCase())
    ) {
      setCategory(nextConfig.defaultCategory);
    }

    if (!editingRecord) {
      if (nextTab === 'social') {
        setFeatured(true);
        setShowInWork(true);
        setShowInSocialShowcase(true);
      } else if (nextTab === 'brand') {
        setFeatured(true);
        setShowInWork(true);
        setShowInSocialShowcase(false);
      } else {
        setFeatured(false);
        setShowInWork(true);
        setShowInSocialShowcase(false);
      }
    }
  };

  const handleStartEdit = (rec: CmsProjectRecord) => {
    setEditingRecord(rec);
    setWorkTab(rec.work_tab);
    setIndexNumber(rec.index_number);
    setTitle(rec.title);
    setCategory(rec.category);
    setNicheLabel(rec.niche_label);
    setPosterSubCategory(rec.poster_sub_category);
    setStatus(rec.status || 'Completed');
    setDescription(rec.description || '');
    setFeatured(rec.featured);
    setShowInWork(rec.show_in_work);
    setShowInSocialShowcase(rec.show_in_social_showcase);
    setTags(rec.tags || []);
    setTagInput('');
    setPrimaryMedia((prev) => {
      revokeObjectUrl(prev?.previewUrl);
      return null;
    });
    setGalleryItems((prev) => {
      prev.forEach((item) => {
        if (item.file) revokeObjectUrl(item.previewUrl);
      });
      return rec.gallery_items.map((item, idx) => ({
        localId: `existing-${rec.id}-${idx}-${Date.now()}`,
        type: item.type,
        previewUrl: item.url,
        label: item.label,
        width: item.width,
        height: item.height,
        existingUrl: item.url,
        existingStoragePath: item.storagePath
      }));
    });
    setPrimaryError('');
    setGalleryError('');
    setPublishFeedback({ message: '', isError: false });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addTagValue = (rawTag: string) => {
    const clean = rawTag.replace(/^#+/, '').trim().slice(0, 32);
    if (!clean) return;
    setTags((prev) => {
      if (prev.length >= MAX_TAGS) return prev;
      if (prev.some((existing) => existing.toLowerCase() === clean.toLowerCase())) {
        return prev;
      }
      return [...prev, clean];
    });
  };

  const handleTagKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      addTagValue(tagInput);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((item) => item !== tagToRemove));
  };

  const handlePrimarySelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    setConvertingPrimary(true);
    setPrimaryError('');
    setPublishFeedback({ message: '', isError: false });

    try {
      const prepared = await preparePortfolioMediaFile(selectedFile, { maxWidth: 1920, quality: 0.85 });
      setPrimaryMedia((prev) => {
        revokeObjectUrl(prev?.previewUrl);
        return prepared;
      });
    } catch (err) {
      setPrimaryError(err instanceof Error ? err.message : 'Failed to prepare cover media.');
    } finally {
      setConvertingPrimary(false);
    }
  };

  const clearPrimaryMedia = () => {
    setPrimaryMedia((prev) => {
      revokeObjectUrl(prev?.previewUrl);
      return null;
    });
    setPrimaryError('');
    if (primaryInputRef.current) primaryInputRef.current.value = '';
  };

  const handleGallerySelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files ? Array.from(event.target.files) : [];
    if (!fileList.length) return;

    const remainingSlots = MAX_GALLERY_ITEMS - galleryItems.length;
    if (remainingSlots <= 0) {
      setGalleryError(`Maximum ${MAX_GALLERY_ITEMS} gallery items allowed per project.`);
      return;
    }

    const sortedFiles = [...fileList]
      .sort((a, b) => compareNaturalFilenames(a.name, b.name))
      .slice(0, remainingSlots);

    setConvertingGallery(true);
    setGalleryError('');
    setPublishFeedback({ message: '', isError: false });

    const added: DraftGalleryItem[] = [];
    const failedNames: string[] = [];

    for (let i = 0; i < sortedFiles.length; i++) {
      const file = sortedFiles[i];
      setGalleryProgress(`Optimizing ${i + 1} / ${sortedFiles.length}...`);
      try {
        const prepared = await preparePortfolioMediaFile(file, { maxWidth: 1920, quality: 0.85 });
        const rawBase = file.name.replace(/\.[^/.]+$/, '').trim() || `Slide ${galleryItems.length + i + 1}`;
        added.push({
          localId: `new-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          type: prepared.type,
          previewUrl: prepared.previewUrl,
          label: rawBase,
          width: prepared.width,
          height: prepared.height,
          file: prepared.file,
          outputSize: prepared.outputSize,
          originalSize: prepared.originalSize,
          savingsPercent: prepared.savingsPercent
        });
      } catch {
        failedNames.push(file.name);
      }
    }

    if (added.length) {
      setGalleryItems((prev) => [...prev, ...added]);
    }
    if (failedNames.length) {
      setGalleryError(`Skipped invalid files: ${failedNames.join(', ')}`);
    } else if (fileList.length > remainingSlots) {
      setGalleryError(`Only added ${remainingSlots} item(s) to stay within the ${MAX_GALLERY_ITEMS}-item limit.`);
    }

    setGalleryProgress('');
    setConvertingGallery(false);
    if (galleryInputRef.current) galleryInputRef.current.value = '';
  };

  const moveGalleryItem = (idx: number, delta: -1 | 1) => {
    setGalleryItems((prev) => {
      const nextIdx = idx + delta;
      if (nextIdx < 0 || nextIdx >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, item);
      return copy;
    });
  };

  const updateGalleryLabel = (localId: string, nextLabel: string) => {
    setGalleryItems((prev) =>
      prev.map((item) => (item.localId === localId ? { ...item, label: nextLabel } : item))
    );
  };

  const removeGalleryItem = (localId: string) => {
    setGalleryItems((prev) => {
      const target = prev.find((i) => i.localId === localId);
      if (target?.file) {
        revokeObjectUrl(target.previewUrl);
      }
      return prev.filter((i) => i.localId !== localId);
    });
  };

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const client = getSupabaseClient();
    if (!client) return;

    setLoginError('');
    setLoggingIn(true);
    try {
      const { error } = await client.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword
      });
      if (error) {
        setLoginError(error.message);
      } else {
        setLoginPassword('');
      }
    } catch {
      setLoginError('Unable to reach Supabase authentication service.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    const client = getSupabaseClient();
    if (!client) return;
    await client.auth.signOut();
    setUser(null);
    setRecords([]);
  };

  const handleSaveProject = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const client = getSupabaseClient();
    if (!client || !user || !isAdmin) return;

    const cleanTitle = title.trim();
    const cleanIndex = indexNumber.trim() || getNextIndexNumber(records);
    const cleanCategory = category.trim() || tabConfig.defaultCategory;

    if (!cleanTitle) {
      setPublishFeedback({ message: 'Project title is required.', isError: true });
      return;
    }
    if (!featured && !showInWork && !showInSocialShowcase) {
      setPublishFeedback({
        message: 'Select at least one placement tab (Selected Projects, Work Catalog, or Social Media Showcase).',
        isError: true
      });
      return;
    }
    if (!editingRecord && !primaryMedia) {
      setPublishFeedback({
        message: 'Select a cover image or MP4 preview before publishing.',
        isError: true
      });
      return;
    }

    setPublishing(true);
    setPublishFeedback({ message: '', isError: false });

    const newlyUploadedPaths: string[] = [];
    const slug = slugifyTitle(cleanTitle);
    const batchTs = Date.now();

    try {
      // 1. Primary cover upload (only if user picked a new file)
      let finalImageUrl = editingRecord?.image_url || '';
      let finalStoragePath = editingRecord?.storage_path || '';
      let finalWidth = editingRecord?.image_width || 1920;
      let finalHeight = editingRecord?.image_height || 1440;

      if (primaryMedia) {
        const ext = primaryMedia.type === 'video' ? 'mp4' : 'webp';
        const storagePath = `projects/${batchTs}-${slug}-cover.${ext}`;
        const contentType = primaryMedia.type === 'video' ? 'video/mp4' : 'image/webp';

        const { error: uploadErr } = await client.storage
          .from(PORTFOLIO_BUCKET)
          .upload(storagePath, primaryMedia.file, { contentType, upsert: false });

        if (uploadErr) {
          throw new Error(`Cover upload failed: ${uploadErr.message}`);
        }
        newlyUploadedPaths.push(storagePath);

        const {
          data: { publicUrl }
        } = client.storage.from(PORTFOLIO_BUCKET).getPublicUrl(storagePath);

        finalImageUrl = publicUrl;
        finalStoragePath = storagePath;
        finalWidth = primaryMedia.width;
        finalHeight = primaryMedia.height;
      }

      // 2. Upload any new gallery items in exact user order
      const finalGalleryItems: CmsGalleryMediaItem[] = [];
      for (let i = 0; i < galleryItems.length; i++) {
        const draft = galleryItems[i];
        const codePrefix = workTab === 'social' ? 'POST' : workTab === 'poster' ? 'VARIANT' : 'ARTBOARD';
        const code = `${codePrefix} ${String(i + 1).padStart(2, '0')}`;
        const cleanItemLabel = draft.label.trim() || `${cleanTitle} ${code}`;

        if (draft.existingUrl && draft.existingStoragePath && !draft.file) {
          finalGalleryItems.push({
            type: draft.type,
            url: draft.existingUrl,
            storagePath: draft.existingStoragePath,
            width: draft.width,
            height: draft.height,
            label: cleanItemLabel,
            code
          });
          continue;
        }

        if (draft.file) {
          const ext = draft.type === 'video' ? 'mp4' : 'webp';
          const itemPath = `projects/${batchTs}-${slug}-item-${String(i + 1).padStart(2, '0')}.${ext}`;
          const contentType = draft.type === 'video' ? 'video/mp4' : 'image/webp';

          const { error: itemUploadErr } = await client.storage
            .from(PORTFOLIO_BUCKET)
            .upload(itemPath, draft.file, { contentType, upsert: false });

          if (itemUploadErr) {
            throw new Error(`Gallery upload failed on item ${i + 1}: ${itemUploadErr.message}`);
          }
          newlyUploadedPaths.push(itemPath);

          const {
            data: { publicUrl }
          } = client.storage.from(PORTFOLIO_BUCKET).getPublicUrl(itemPath);

          finalGalleryItems.push({
            type: draft.type,
            url: publicUrl,
            storagePath: itemPath,
            width: draft.width,
            height: draft.height,
            label: cleanItemLabel,
            code
          });
        }
      }

      // 3. Persist database row
      const payload = {
        index_number: cleanIndex,
        title: cleanTitle,
        category: cleanCategory,
        work_tab: workTab,
        niche_label: nicheLabel.trim(),
        tags,
        status,
        description: description.trim(),
        image_url: finalImageUrl,
        storage_path: finalStoragePath,
        image_width: finalWidth,
        image_height: finalHeight,
        featured,
        show_in_work: showInWork,
        show_in_social_showcase: showInSocialShowcase,
        poster_sub_category: posterSubCategory,
        gallery_items: finalGalleryItems,
        updated_at: new Date().toISOString()
      };

      if (editingRecord) {
        const { error: updateErr } = await client
          .from('projects')
          .update(payload)
          .eq('id', editingRecord.id);

        if (updateErr) {
          throw new Error(`Database update failed: ${updateErr.message}`);
        }

        // Remove replaced cover & removed gallery files only after DB update succeeds
        const pathsToDelete: string[] = [];
        if (primaryMedia && editingRecord.storage_path && editingRecord.storage_path !== finalStoragePath) {
          pathsToDelete.push(editingRecord.storage_path);
        }
        const retainedPaths = new Set(finalGalleryItems.map((item) => item.storagePath));
        for (const oldItem of editingRecord.gallery_items) {
          if (oldItem.storagePath && !retainedPaths.has(oldItem.storagePath)) {
            pathsToDelete.push(oldItem.storagePath);
          }
        }
        if (pathsToDelete.length) {
          await client.storage.from(PORTFOLIO_BUCKET).remove(pathsToDelete);
        }

        setPublishFeedback({
          message: `"${cleanTitle}" updated and synced to selected tabs.`,
          isError: false
        });
      } else {
        const { error: insertErr } = await client.from('projects').insert(payload);
        if (insertErr) {
          throw new Error(`Database insert failed: ${insertErr.message}`);
        }
        setPublishFeedback({
          message: `"${cleanTitle}" published with ${finalGalleryItems.length + 1} optimized asset(s).`,
          isError: false
        });
      }

      resetFormToCreate(records, workTab);
      await loadRecords();
    } catch (err) {
      if (newlyUploadedPaths.length) {
        await client.storage.from(PORTFOLIO_BUCKET).remove(newlyUploadedPaths);
      }
      setPublishFeedback({
        message: err instanceof Error ? err.message : 'Saving project failed.',
        isError: true
      });
    } finally {
      setPublishing(false);
    }
  };

  const handleDeleteRecord = async (record: CmsProjectRecord) => {
    const client = getSupabaseClient();
    if (!client || !user || !isAdmin) return;

    setDeletingId(record.id);
    setRecordsError('');

    try {
      const { error: dbError } = await client.from('projects').delete().eq('id', record.id);
      if (dbError) {
        throw new Error(dbError.message);
      }

      const pathsToRemove = [
        record.storage_path,
        ...record.gallery_items.map((item) => item.storagePath)
      ].filter(Boolean);

      if (pathsToRemove.length) {
        await client.storage.from(PORTFOLIO_BUCKET).remove(pathsToRemove);
      }

      if (editingRecord?.id === record.id) {
        resetFormToCreate(records.filter((r) => r.id !== record.id), workTab);
      }
      setConfirmDeleteId(null);
      await loadRecords();
    } catch (err) {
      setRecordsError(err instanceof Error ? err.message : 'Failed to delete project record.');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredRecords = useMemo(() => {
    if (recordsFilter === 'all') return records;
    return records.filter((rec) => rec.work_tab === recordsFilter);
  }, [records, recordsFilter]);

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-white/25 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none';

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F8FAFC]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-white/12 bg-[#07080B]/95">
        <div className="mx-auto flex min-h-[72px] w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#1D4ED8] hover:text-[#60A5FA]"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </a>
            <div>
              <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                Nookspace CMS
              </p>
              <h1 className="m-0 text-base font-extrabold tracking-tight sm:text-lg">
                Portfolio &amp; Media Studio
              </h1>
            </div>
          </div>

          {user && (
            <div className="flex items-center gap-3">
              <span className="hidden text-xs font-medium text-[#94A3B8] sm:inline">
                {user.email}
              </span>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#1D4ED8]"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[1320px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {!authChecked ? (
          <div className="rounded-3xl border border-white/12 bg-[#0F1219] p-8 text-sm text-[#94A3B8]" role="status">
            Checking administrator session...
          </div>
        ) : !configured ? (
          /* Unconfigured State */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section
              aria-labelledby="setup-guide-heading"
              className="rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8 lg:col-span-6"
            >
              <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                Environment Setup Needed
              </p>
              <h2 id="setup-guide-heading" className="mt-2 text-2xl font-extrabold tracking-tight">
                Connect Supabase Database &amp; Storage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Your public portfolio keeps displaying all local projects cleanly. To unlock cloud publishing from this dashboard, finish these three setup steps:
              </p>

              <ol className="mt-6 space-y-4 border-t border-white/12 pt-6 text-sm">
                <li className="flex gap-3">
                  <span className="font-bold text-[#60A5FA]">01</span>
                  <div>
                    <strong className="block text-[#F8FAFC]">Run database &amp; storage SQL</strong>
                    <span className="text-[#94A3B8]">
                      Execute <code className="text-[#F8FAFC]">supabase/schema.sql</code> inside the Supabase SQL Editor to create the <code className="text-[#F8FAFC]">projects</code> table, RLS policies, and <code className="text-[#F8FAFC]">portfolio-images</code> bucket.
                    </span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#60A5FA]">02</span>
                  <div>
                    <strong className="block text-[#F8FAFC]">Create admin account &amp; lock signups</strong>
                    <span className="text-[#94A3B8]">
                      Add an Email + Password user in Supabase Authentication &gt; Users, assign <code className="text-[#F8FAFC]">{'{"role":"admin"}'}</code> in <code className="text-[#F8FAFC]">app_metadata</code>, and disable public signups and anonymous sign-ins in Auth settings.
                    </span>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-[#60A5FA]">03</span>
                  <div>
                    <strong className="block text-[#F8FAFC]">Set environment keys</strong>
                    <span className="text-[#94A3B8]">
                      Copy <code className="text-[#F8FAFC]">.env.local.example</code> to <code className="text-[#F8FAFC]">.env.local</code> with <code className="text-[#F8FAFC]">NEXT_PUBLIC_SUPABASE_URL</code> and <code className="text-[#F8FAFC]">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>.
                    </span>
                  </div>
                </li>
              </ol>
            </section>

            {/* WebP Optimizer Sandbox */}
            <section
              aria-labelledby="webp-sandbox-heading"
              className="rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8 lg:col-span-6"
            >
              <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                Client-Side Optimizer Ready
              </p>
              <h2 id="webp-sandbox-heading" className="mt-2 text-2xl font-extrabold tracking-tight">
                Auto-WebP Converter Preview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Test automatic proportional scaling (max width 1920px) and 85% WebP encoding locally before connecting Supabase.
              </p>

              <div className="mt-6">
                <label
                  htmlFor="sandbox-webp-file"
                  className="flex min-h-[116px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/30 bg-[#07080B] px-5 py-6 text-center transition-colors hover:border-[#1D4ED8]"
                >
                  <span className="text-sm font-bold text-[#F8FAFC]">
                    {convertingPrimary ? 'Converting image to WebP...' : 'Choose PNG, JPG, or BMP image'}
                  </span>
                  <span className="mt-1 text-xs text-[#94A3B8]">
                    Resizes proportionally to max 1920px width and compresses at 85% WebP
                  </span>
                </label>
                <input
                  id="sandbox-webp-file"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/bmp"
                  onChange={(e) => void handlePrimarySelect(e)}
                  className="sr-only"
                />
              </div>

              {primaryError && (
                <p role="alert" className="mt-3 text-xs font-semibold text-[#FCA5A5]">
                  {primaryError}
                </p>
              )}

              {primaryMedia && primaryMedia.type === 'image' && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/12 bg-[#07080B]">
                  <div className="aspect-[16/10] w-full bg-[#07080B] p-3">
                    <img
                      src={primaryMedia.previewUrl}
                      alt={`WebP preview for ${primaryMedia.fileName}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-t border-white/12 p-4 text-xs sm:grid-cols-4">
                    <div>
                      <span className="block text-[#94A3B8]">Original</span>
                      <strong className="mt-0.5 block text-[#F8FAFC]">{formatBytes(primaryMedia.originalSize)}</strong>
                    </div>
                    <div>
                      <span className="block text-[#94A3B8]">WebP Output</span>
                      <strong className="mt-0.5 block text-[#60A5FA]">{formatBytes(primaryMedia.outputSize)}</strong>
                    </div>
                    <div>
                      <span className="block text-[#94A3B8]">Savings</span>
                      <strong className="mt-0.5 block text-[#86EFAC]">{primaryMedia.savingsPercent}%</strong>
                    </div>
                    <div>
                      <span className="block text-[#94A3B8]">Dimensions</span>
                      <strong className="mt-0.5 block text-[#F8FAFC]">
                        {primaryMedia.width}x{primaryMedia.height}
                      </strong>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        ) : !user ? (
          /* Authenticated Gate */
          <section
            aria-labelledby="admin-login-heading"
            className="mx-auto max-w-md rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8"
          >
            <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
              Admin Gate
            </p>
            <h2 id="admin-login-heading" className="mt-2 text-2xl font-extrabold tracking-tight">
              Sign in to Nookspace CMS
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Public visitors have read-only access. Sign in with your Supabase Auth credentials to publish or edit portfolio entries.
            </p>

            <form onSubmit={(e) => void handleLogin(e)} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-login-email" className="block text-sm font-semibold">
                  Email
                </label>
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@nookspace.my.id"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="admin-login-password" className="block text-sm font-semibold">
                  Password
                </label>
                <input
                  id="admin-login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className={inputClass}
                />
              </div>

              {loginError && (
                <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#1D4ED8] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]"
              >
                {loggingIn ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          </section>
        ) : !isAdmin ? (
          /* Non-Admin Authenticated Block */
          <section
            aria-labelledby="admin-role-required-heading"
            role="alert"
            className="mx-auto max-w-md rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8"
          >
            <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
              Admin Role Required
            </p>
            <h2 id="admin-role-required-heading" className="mt-2 text-2xl font-extrabold tracking-tight">
              Access Restricted
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              This account (<strong className="text-[#F8FAFC]">{user.email}</strong>) does not carry the{' '}
              <code className="text-[#F8FAFC]">app_metadata.role = &quot;admin&quot;</code> claim required to manage portfolio items.
            </p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#1D4ED8] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]"
            >
              Sign out
            </button>
          </section>
        ) : (
          /* Complete Authenticated CMS Studio */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Studio Editor */}
            <section
              aria-labelledby="publish-work-heading"
              className="rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8 lg:col-span-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/12 pb-5">
                <div>
                  <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                    {editingRecord ? 'Edit Mode' : 'Publish Entry'}
                  </p>
                  <h2 id="publish-work-heading" className="mt-1 text-2xl font-extrabold tracking-tight">
                    {editingRecord ? `Editing ${editingRecord.title}` : 'Add Portfolio Project'}
                  </h2>
                </div>

                {editingRecord && (
                  <button
                    type="button"
                    onClick={() => resetFormToCreate(records, 'brand')}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#1D4ED8]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={(e) => void handleSaveProject(e)} className="mt-6 space-y-6">
                {/* 01. Portfolio Type (Which Category Tab) */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                    01 · Portfolio Category Tab
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-2" role="group" aria-label="Choose portfolio type">
                    {WORK_TAB_OPTIONS.map((opt) => {
                      const active = workTab === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleSelectWorkTab(opt.key)}
                          className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition-colors sm:text-sm ${
                            active
                              ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                              : 'border-white/20 bg-[#07080B] text-[#F8FAFC] hover:border-[#1D4ED8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 02. Destination Sections / Tabs */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                    02 · Display Destinations
                  </span>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Choose every section and showcase tab where this entry should appear on the website.
                  </p>
                  <div className="mt-3 space-y-2.5">
                    <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-3 transition-colors hover:border-[#1D4ED8]">
                      <input
                        type="checkbox"
                        checked={showInWork}
                        onChange={(e) => setShowInWork(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#1D4ED8]"
                      />
                      <div>
                        <span className="block text-sm font-bold text-[#F8FAFC]">
                          Work Catalog ({tabConfig.label} Tab)
                        </span>
                        <span className="block text-xs text-[#94A3B8]">
                          Appears inside the searchable Work section under All and {tabConfig.label}.
                        </span>
                      </div>
                    </label>

                    <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-3 transition-colors hover:border-[#1D4ED8]">
                      <input
                        type="checkbox"
                        checked={showInSocialShowcase}
                        onChange={(e) => setShowInSocialShowcase(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#1D4ED8]"
                      />
                      <div>
                        <span className="block text-sm font-bold text-[#F8FAFC]">
                          Social Media 3x3 Showcase (Dedicated Brand Tab)
                        </span>
                        <span className="block text-xs text-[#94A3B8]">
                          Creates its own interactive tab in Social Media 3x3 Preview with phone frame + grid feed.
                        </span>
                      </div>
                    </label>

                    <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-3 transition-colors hover:border-[#1D4ED8]">
                      <input
                        type="checkbox"
                        checked={featured}
                        onChange={(e) => setFeatured(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#1D4ED8]"
                      />
                      <div>
                        <span className="block text-sm font-bold text-[#F8FAFC]">
                          Selected Projects Carousel
                        </span>
                        <span className="block text-xs text-[#94A3B8]">
                          Highlights this project inside the 3D stacked Selected Projects hero carousel.
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* 03. Project Details */}
                <div className="space-y-4 border-t border-white/12 pt-5">
                  <span className="block text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                    03 · Project Details &amp; Metadata
                  </span>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <div>
                      <label htmlFor="cms-index" className="block text-sm font-semibold">
                        Index
                      </label>
                      <input
                        id="cms-index"
                        type="text"
                        maxLength={16}
                        value={indexNumber}
                        onChange={(e) => setIndexNumber(e.target.value)}
                        placeholder="01"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label htmlFor="cms-title" className="block text-sm font-semibold">
                        Project Title *
                      </label>
                      <input
                        id="cms-title"
                        type="text"
                        required
                        maxLength={160}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Project or brand name (e.g. Bun&Co)"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cms-niche" className="block text-sm font-semibold">
                        Niche / Subtitle Tag
                      </label>
                      <input
                        id="cms-niche"
                        type="text"
                        maxLength={60}
                        value={nicheLabel}
                        onChange={(e) => setNicheLabel(e.target.value)}
                        placeholder="e.g. Bakery & Cafe, Perfume Brand"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="cms-status" className="block text-sm font-semibold">
                        Status
                      </label>
                      <select
                        id="cms-status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className={inputClass}
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cms-category" className="block text-sm font-semibold">
                        Category Display Label
                      </label>
                      <input
                        id="cms-category"
                        type="text"
                        maxLength={80}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder={tabConfig.defaultCategory}
                        className={inputClass}
                      />
                    </div>

                    {workTab === 'poster' && (
                      <div>
                        <label htmlFor="cms-poster-sub" className="block text-sm font-semibold">
                          Poster Sub-Category
                        </label>
                        <select
                          id="cms-poster-sub"
                          value={posterSubCategory}
                          onChange={(e) => setPosterSubCategory(e.target.value as CmsPosterSubCategory)}
                          className={inputClass}
                        >
                          {POSTER_SUBCATEGORIES.map((sub) => (
                            <option key={sub.key} value={sub.key}>
                              {sub.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Interactive Tag Builder */}
                  <div>
                    <label htmlFor="cms-tag-input" className="block text-sm font-semibold">
                      Project Tags ({tags.length}/{MAX_TAGS})
                    </label>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">
                      Shown as badges on Work cards, Case Study modal, and Social 3x3 showcase, and indexed in Search.
                    </p>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        id="cms-tag-input"
                        type="text"
                        maxLength={32}
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                        placeholder="Type tag & press Enter (e.g. F&B)"
                        className="w-full rounded-xl border border-white/25 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          addTagValue(tagInput);
                          setTagInput('');
                        }}
                        className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl border border-white/25 bg-[#07080B] px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#1D4ED8]"
                      >
                        Add Tag
                      </button>
                    </div>

                    {/* Quick presets */}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {tabConfig.presetTags.map((preset) => {
                        const alreadyAdded = tags.some((t) => t.toLowerCase() === preset.toLowerCase());
                        return (
                          <button
                            key={`${workTab}-preset-${preset}`}
                            type="button"
                            disabled={alreadyAdded || tags.length >= MAX_TAGS}
                            onClick={() => addTagValue(preset)}
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              alreadyAdded
                                ? 'border-[#1D4ED8] bg-[#1D4ED8]/20 text-[#93C5FD]'
                                : 'border-white/15 bg-[#07080B] text-[#94A3B8] hover:border-[#1D4ED8] hover:text-white'
                            }`}
                          >
                            + {preset}
                          </button>
                        );
                      })}
                    </div>

                    {tags.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <li
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8] bg-[#1D4ED8]/15 pl-3 pr-1.5 py-1 text-xs font-bold text-[#F8FAFC]"
                          >
                            <span>#{tag}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(tag)}
                              aria-label={`Remove tag ${tag}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#94A3B8] hover:bg-white/10 hover:text-white"
                            >
                              <CloseIcon className="h-3 w-3" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cms-description" className="block text-sm font-semibold">
                      Description
                    </label>
                    <textarea
                      id="cms-description"
                      rows={3}
                      maxLength={5000}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Concise concept, client context, and design direction"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* 04. Media Uploaders */}
                <div className="space-y-5 border-t border-white/12 pt-5">
                  <span className="block text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                    04 · Artwork &amp; Gallery Media
                  </span>

                  {/* Primary Artwork / Phone Preview */}
                  <div>
                    <span className="block text-sm font-semibold">
                      {tabConfig.coverLabel} {editingRecord ? '' : '*'}
                    </span>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">{tabConfig.coverHint}</p>

                    <label
                      htmlFor="admin-primary-file"
                      className="mt-2 flex min-h-[96px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/30 bg-[#07080B] px-4 py-4 text-center transition-colors hover:border-[#1D4ED8]"
                    >
                      <span className="text-sm font-bold text-[#F8FAFC]">
                        {convertingPrimary
                          ? 'Preparing media...'
                          : editingRecord
                            ? 'Replace Cover / Phone Preview (optional)'
                            : 'Select PNG, JPG, WEBP, BMP, or MP4'}
                      </span>
                      <span className="mt-1 text-xs text-[#94A3B8]">
                        Images convert to max 1920px WebP (85%); MP4 up to 25 MB
                      </span>
                    </label>
                    <input
                      ref={primaryInputRef}
                      id="admin-primary-file"
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/bmp,video/mp4"
                      onChange={(e) => void handlePrimarySelect(e)}
                      className="sr-only"
                    />

                    {primaryError && (
                      <p role="alert" className="mt-2 text-xs font-semibold text-[#FCA5A5]">
                        {primaryError}
                      </p>
                    )}

                    {(primaryMedia || editingRecord) && (
                      <div className="mt-3 overflow-hidden rounded-2xl border border-white/12 bg-[#07080B]">
                        <div className="flex items-center justify-between border-b border-white/12 px-4 py-2 text-xs">
                          <span className="truncate font-semibold text-[#F8FAFC]">
                            {primaryMedia ? primaryMedia.fileName : 'Current Saved Cover'}
                          </span>
                          {primaryMedia && (
                            <button
                              type="button"
                              onClick={clearPrimaryMedia}
                              aria-label="Discard replacement cover"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#94A3B8] hover:text-white"
                            >
                              <CloseIcon className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <div className="aspect-[16/10] w-full p-2.5">
                          {(primaryMedia?.type || getMediaTypeFromUrl(editingRecord?.image_url || '')) === 'video' ? (
                            <video
                              src={primaryMedia ? primaryMedia.previewUrl : editingRecord?.image_url}
                              controls
                              muted
                              playsInline
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <img
                              src={primaryMedia ? primaryMedia.previewUrl : editingRecord?.image_url}
                              alt="Primary artwork preview"
                              className="h-full w-full object-contain"
                            />
                          )}
                        </div>
                        {primaryMedia && (
                          <div className="grid grid-cols-3 gap-2 border-t border-white/12 px-4 py-2.5 text-xs">
                            <div>
                              <span className="block text-[#94A3B8]">Original</span>
                              <strong>{formatBytes(primaryMedia.originalSize)}</strong>
                            </div>
                            <div>
                              <span className="block text-[#94A3B8]">
                                {primaryMedia.type === 'video' ? 'MP4' : 'WebP'}
                              </span>
                              <strong className="text-[#60A5FA]">{formatBytes(primaryMedia.outputSize)}</strong>
                            </div>
                            <div>
                              <span className="block text-[#94A3B8]">Dimensions</span>
                              <strong className="text-[#F8FAFC]">
                                {primaryMedia.width}x{primaryMedia.height}
                              </strong>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Multi-File Gallery / Social Feed Grid Uploader */}
                  <div>
                    <span className="block text-sm font-semibold">
                      {tabConfig.galleryLabel} ({galleryItems.length}/{MAX_GALLERY_ITEMS})
                    </span>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">{tabConfig.galleryHint}</p>

                    <label
                      htmlFor="admin-gallery-files"
                      className="mt-2 flex min-h-[92px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/30 bg-[#07080B] px-4 py-4 text-center transition-colors hover:border-[#1D4ED8]"
                    >
                      <span className="text-sm font-bold text-[#F8FAFC]">
                        {convertingGallery
                          ? galleryProgress || 'Optimizing gallery files...'
                          : 'Add Multiple Slides / Feed Tiles'}
                      </span>
                      <span className="mt-1 text-xs text-[#94A3B8]">
                        Multi-select PNG, JPG, WEBP, BMP, or MP4 (auto-sorted naturally)
                      </span>
                    </label>
                    <input
                      ref={galleryInputRef}
                      id="admin-gallery-files"
                      type="file"
                      multiple
                      accept="image/png,image/jpeg,image/webp,image/bmp,video/mp4"
                      onChange={(e) => void handleGallerySelect(e)}
                      className="sr-only"
                    />

                    {galleryError && (
                      <p role="alert" className="mt-2 text-xs font-semibold text-[#FCA5A5]">
                        {galleryError}
                      </p>
                    )}

                    {galleryItems.length > 0 && (
                      <ul className="mt-3 space-y-2.5">
                        {galleryItems.map((item, idx) => (
                          <li
                            key={item.localId}
                            className="flex flex-col gap-3 rounded-xl border border-white/12 bg-[#07080B] p-3 sm:flex-row sm:items-center"
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-6 text-center text-xs font-bold text-[#60A5FA]">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {item.type === 'video' ? (
                                <video
                                  src={item.previewUrl}
                                  muted
                                  playsInline
                                  className="h-14 w-14 shrink-0 rounded-lg border border-white/10 bg-black object-cover"
                                />
                              ) : (
                                <img
                                  src={item.previewUrl}
                                  alt={item.label}
                                  className="h-14 w-14 shrink-0 rounded-lg border border-white/10 bg-black object-cover"
                                />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <input
                                type="text"
                                value={item.label}
                                maxLength={80}
                                onChange={(e) => updateGalleryLabel(item.localId, e.target.value)}
                                aria-label={`Label for item ${idx + 1}`}
                                className="w-full rounded-lg border border-white/15 bg-[#0F1219] px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC] focus:border-[#1D4ED8] focus:outline-none"
                              />
                              <p className="mt-1 m-0 text-[11px] text-[#94A3B8]">
                                {item.type.toUpperCase()} · {item.width}x{item.height}
                                {item.outputSize ? ` · ${formatBytes(item.outputSize)}` : ''}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveGalleryItem(idx, -1)}
                                aria-label={`Move item ${idx + 1} up`}
                                className="inline-flex min-h-[36px] items-center rounded-lg border border-white/20 px-2.5 text-xs font-semibold text-[#F8FAFC] disabled:opacity-40 hover:border-[#1D4ED8]"
                              >
                                Up
                              </button>
                              <button
                                type="button"
                                disabled={idx === galleryItems.length - 1}
                                onClick={() => moveGalleryItem(idx, 1)}
                                aria-label={`Move item ${idx + 1} down`}
                                className="inline-flex min-h-[36px] items-center rounded-lg border border-white/20 px-2.5 text-xs font-semibold text-[#F8FAFC] disabled:opacity-40 hover:border-[#1D4ED8]"
                              >
                                Down
                              </button>
                              <button
                                type="button"
                                onClick={() => removeGalleryItem(item.localId)}
                                aria-label={`Remove item ${idx + 1}`}
                                className="inline-flex min-h-[36px] items-center rounded-lg border border-white/20 px-2.5 text-xs font-semibold text-[#FCA5A5] hover:border-[#FCA5A5]"
                              >
                                Remove
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {publishFeedback.message && (
                  <p
                    role={publishFeedback.isError ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`text-xs font-semibold ${
                      publishFeedback.isError ? 'text-[#FCA5A5]' : 'text-[#86EFAC]'
                    }`}
                  >
                    {publishFeedback.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={publishing || convertingPrimary || convertingGallery}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  <CheckIcon className="h-4 w-4" />
                  <span>
                    {publishing
                      ? 'Uploading & Saving...'
                      : editingRecord
                        ? 'Save Project Changes'
                        : 'Publish Project'}
                  </span>
                </button>
              </form>
            </section>

            {/* Right Database Records */}
            <section
              aria-labelledby="records-heading"
              className="rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8 lg:col-span-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
                <div>
                  <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                    Database Records
                  </p>
                  <h2 id="records-heading" className="mt-1 text-2xl font-extrabold tracking-tight">
                    Published Cloud Projects ({records.length})
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => void loadRecords()}
                  disabled={loadingRecords}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#1D4ED8]"
                >
                  {loadingRecords ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>

              {/* Records Tab Filter */}
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter saved cloud projects">
                {(
                  [
                    { key: 'all', label: `All (${records.length})` },
                    { key: 'brand', label: `Brand (${records.filter((r) => r.work_tab === 'brand').length})` },
                    { key: 'social', label: `Social (${records.filter((r) => r.work_tab === 'social').length})` },
                    { key: 'poster', label: `Poster (${records.filter((r) => r.work_tab === 'poster').length})` }
                  ] as const
                ).map((f) => {
                  const active = recordsFilter === f.key;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRecordsFilter(f.key)}
                      className={`min-h-[38px] rounded-full border px-3.5 text-xs font-bold transition-colors ${
                        active
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                          : 'border-white/20 bg-[#07080B] text-[#94A3B8] hover:border-[#1D4ED8] hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              {recordsError && (
                <div role="alert" className="mt-5 rounded-2xl border border-[#FCA5A5]/40 bg-[#07080B] p-4 text-xs text-[#FCA5A5]">
                  <p className="m-0 font-semibold">{recordsError}</p>
                </div>
              )}

              {loadingRecords ? (
                <div role="status" className="mt-6 py-10 text-center text-sm text-[#94A3B8]">
                  Loading records from Supabase...
                </div>
              ) : filteredRecords.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#07080B] px-6 py-12 text-center">
                  <p className="m-0 text-base font-bold text-[#F8FAFC]">No cloud projects in this tab yet.</p>
                  <p className="mt-1.5 text-sm text-[#94A3B8]">
                    Use the studio editor on the left to add or assign portfolio items here.
                  </p>
                </div>
              ) : (
                <ul className="mt-5 divide-y divide-white/12">
                  {filteredRecords.map((rec) => {
                    const isConfirming = confirmDeleteId === rec.id;
                    const isDeleting = deletingId === rec.id;
                    const isEditing = editingRecord?.id === rec.id;
                    const isVideoCover = getMediaTypeFromUrl(rec.image_url) === 'video';
                    return (
                      <li
                        key={rec.id}
                        className={`flex flex-col gap-4 py-4 sm:flex-row sm:items-start sm:justify-between ${
                          isEditing ? 'rounded-xl bg-[#1D4ED8]/10 px-3' : ''
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-4">
                          {isVideoCover ? (
                            <video
                              src={rec.image_url}
                              muted
                              playsInline
                              className="h-16 w-20 shrink-0 rounded-xl border border-white/12 bg-[#07080B] object-cover"
                            />
                          ) : (
                            <img
                              src={rec.image_url}
                              alt={rec.title}
                              width={96}
                              height={72}
                              className="h-16 w-20 shrink-0 rounded-xl border border-white/12 bg-[#07080B] object-cover"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold text-[#60A5FA]">{rec.index_number}</span>
                              <span className="rounded-full border border-[#1D4ED8] px-2 py-0.5 text-[11px] font-semibold text-[#60A5FA]">
                                {rec.status}
                              </span>
                              <span className="rounded-full border border-white/20 px-2 py-0.5 text-[11px] font-semibold text-[#F8FAFC]">
                                {rec.work_tab.toUpperCase()}
                              </span>
                            </div>

                            <h3 className="mt-1 truncate text-base font-extrabold text-[#F8FAFC]">
                              {rec.title}
                            </h3>
                            <p className="m-0 truncate text-xs text-[#94A3B8]">
                              {rec.niche_label ? `${rec.category} · ${rec.niche_label}` : rec.category}
                              {rec.gallery_items.length > 0 ? ` · +${rec.gallery_items.length} tiles` : ''}
                            </p>

                            {/* Placement badges */}
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {rec.show_in_work && (
                                <span className="rounded-md bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-[#F8FAFC]">
                                  Work Tab
                                </span>
                              )}
                              {rec.show_in_social_showcase && (
                                <span className="rounded-md bg-[#1D4ED8]/25 px-2 py-0.5 text-[10px] font-semibold text-[#93C5FD]">
                                  Social 3x3 Tab
                                </span>
                              )}
                              {rec.featured && (
                                <span className="rounded-md bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-[#F8FAFC]">
                                  Selected Carousel
                                </span>
                              )}
                            </div>

                            {rec.tags.length > 0 && (
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {rec.tags.map((t) => (
                                  <span key={`${rec.id}-${t}`} className="text-[11px] text-[#60A5FA]">
                                    #{t}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {isConfirming ? (
                            <>
                              <button
                                type="button"
                                disabled={isDeleting}
                                onClick={() => void handleDeleteRecord(rec)}
                                className="inline-flex min-h-[44px] items-center rounded-full bg-[#B91C1C] px-4 text-xs font-bold text-white hover:bg-[#991B1B]"
                              >
                                {isDeleting ? 'Deleting...' : 'Confirm'}
                              </button>
                              <button
                                type="button"
                                disabled={isDeleting}
                                onClick={() => setConfirmDeleteId(null)}
                                className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-xs font-semibold text-[#94A3B8] hover:text-white"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStartEdit(rec)}
                                className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#1D4ED8] hover:text-[#60A5FA]"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(rec.id)}
                                className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#FCA5A5] hover:text-[#FCA5A5]"
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
