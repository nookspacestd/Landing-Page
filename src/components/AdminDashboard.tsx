'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  getSupabaseClient,
  isSupabaseConfigured,
  PORTFOLIO_BUCKET,
  type CmsProjectRecord
} from '@/lib/supabase';
import {
  convertImageToWebp,
  formatBytes,
  type WebpConversionResult
} from '@/lib/webp';
import { ArrowLeftIcon, CheckIcon, CloseIcon } from './Icons';

const ADMIN_CATEGORIES = [
  'Brand Identity',
  'Social Media',
  'Poster Design',
  'Visual Storytelling',
  'UI/UX Design',
  'Graphic Design'
];

const STATUS_OPTIONS = ['Completed', 'In development'];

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

function isAdminUser(user: User | null): boolean {
  return user?.app_metadata?.role === 'admin';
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
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Publish form state
  const [indexNumber, setIndexNumber] = useState('01');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Brand Identity');
  const [status, setStatus] = useState('Completed');
  const [featured, setFeatured] = useState(true);
  const [description, setDescription] = useState('');

  // WebP converter state (used both in authenticated publish panel & unconfigured sandbox)
  const [converting, setConverting] = useState(false);
  const [webpResult, setWebpResult] = useState<WebpConversionResult | null>(null);
  const [webpError, setWebpError] = useState('');

  const [publishing, setPublishing] = useState(false);
  const [publishFeedback, setPublishFeedback] = useState<{ message: string; isError: boolean }>({
    message: '',
    isError: false
  });

  const revokePreview = useCallback((result: WebpConversionResult | null) => {
    if (result?.previewUrl) {
      URL.revokeObjectURL(result.previewUrl);
    }
  }, []);

  useEffect(() => {
    return () => {
      revokePreview(webpResult);
    };
  }, [webpResult, revokePreview]);

  const loadRecords = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) return;
    setLoadingRecords(true);
    setRecordsError('');

    try {
      const { data, error } = await client
        .from('projects')
        .select(
          'id, index_number, title, category, status, description, image_url, storage_path, image_width, image_height, featured, created_at'
        )
        .order('index_number', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) {
        setRecordsError(error.message || 'Failed to load database records.');
        return;
      }

      const list = (data || []) as CmsProjectRecord[];
      setRecords(list);
      setIndexNumber(getNextIndexNumber(list));
    } catch {
      setRecordsError('Network error while connecting to Supabase.');
    } finally {
      setLoadingRecords(false);
    }
  }, []);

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
      // Defer getUser() verification outside the auth callback to avoid lockups.
      setTimeout(verifyAndSyncUser, 0);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadRecords]);

  const handleImageSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    setConverting(true);
    setWebpError('');
    setPublishFeedback({ message: '', isError: false });

    try {
      const result = await convertImageToWebp(selectedFile, { maxWidth: 1920, quality: 0.85 });
      setWebpResult((prev) => {
        revokePreview(prev);
        return result;
      });
    } catch (err) {
      setWebpError(err instanceof Error ? err.message : 'Failed to convert image to WebP.');
    } finally {
      setConverting(false);
    }
  };

  const clearSelectedImage = () => {
    setWebpResult((prev) => {
      revokePreview(prev);
      return null;
    });
    setWebpError('');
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

  const handlePublish = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const client = getSupabaseClient();
    if (!client || !user || !isAdmin) return;

    const cleanTitle = title.trim();
    const cleanIndex = indexNumber.trim() || getNextIndexNumber(records);
    if (!cleanTitle) {
      setPublishFeedback({ message: 'Project title is required.', isError: true });
      return;
    }
    if (!webpResult) {
      setPublishFeedback({ message: 'Select an image so it converts to WebP before publishing.', isError: true });
      return;
    }

    setPublishing(true);
    setPublishFeedback({ message: '', isError: false });
    const storagePath = `projects/${Date.now()}-${slugifyTitle(cleanTitle)}.webp`;

    try {
      const { error: uploadError } = await client.storage
        .from(PORTFOLIO_BUCKET)
        .upload(storagePath, webpResult.file, {
          contentType: 'image/webp',
          upsert: false
        });

      if (uploadError) {
        throw new Error(`Storage upload failed: ${uploadError.message}`);
      }

      const {
        data: { publicUrl }
      } = client.storage.from(PORTFOLIO_BUCKET).getPublicUrl(storagePath);

      const { error: insertError } = await client.from('projects').insert({
        index_number: cleanIndex,
        title: cleanTitle,
        category,
        status,
        description: description.trim(),
        image_url: publicUrl,
        storage_path: storagePath,
        image_width: webpResult.width,
        image_height: webpResult.height,
        featured
      });

      if (insertError) {
        await client.storage.from(PORTFOLIO_BUCKET).remove([storagePath]);
        throw new Error(`Database insert failed: ${insertError.message}`);
      }

      setTitle('');
      setDescription('');
      clearSelectedImage();
      setPublishFeedback({
        message: `"${cleanTitle}" published with optimized WebP image.`,
        isError: false
      });
      await loadRecords();
    } catch (err) {
      setPublishFeedback({
        message: err instanceof Error ? err.message : 'Publishing failed.',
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

      if (record.storage_path) {
        await client.storage.from(PORTFOLIO_BUCKET).remove([record.storage_path]);
      }

      setConfirmDeleteId(null);
      await loadRecords();
    } catch (err) {
      setRecordsError(err instanceof Error ? err.message : 'Failed to delete project record.');
    } finally {
      setDeletingId(null);
    }
  };

  const inputClass =
    'mt-2 w-full rounded-xl border border-white/25 bg-[#07080B] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none';

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F8FAFC]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-white/12 bg-[#07080B]/95">
        <div className="mx-auto flex min-h-[72px] w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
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
                Database &amp; WebP Studio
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

      <main id="main-content" className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {!authChecked ? (
          <div className="rounded-3xl border border-white/12 bg-[#0F1219] p-8 text-sm text-[#94A3B8]" role="status">
            Checking administrator session...
          </div>
        ) : !configured ? (
          /* Unconfigured State: Clear Setup Guide + Working WebP Optimizer Sandbox */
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
                Your public portfolio keeps displaying all 22 local projects cleanly. To unlock cloud publishing from this dashboard, finish these three setup steps:
              </p>

              <ol className="mt-6 space-y-4 border-t border-white/12 pt-6 text-sm">
                <li className="flex gap-3">
                  <span className="font-bold text-[#60A5FA]">01</span>
                  <div>
                    <strong className="block text-[#F8FAFC]">Run database &amp; storage SQL</strong>
                    <span className="text-[#94A3B8]">
                      Execute <code className="text-[#F8FAFC]">supabase/schema.sql</code> inside the Supabase SQL Editor to create the <code className="text-[#F8FAFC]">projects</code> table, RLS policies, and public <code className="text-[#F8FAFC]">portfolio-images</code> bucket.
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
                      Copy <code className="text-[#F8FAFC]">.env.local.example</code> to <code className="text-[#F8FAFC]">.env.local</code> (and Vercel Environment Variables) with <code className="text-[#F8FAFC]">NEXT_PUBLIC_SUPABASE_URL</code> and <code className="text-[#F8FAFC]">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> (or <code className="text-[#F8FAFC]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>).
                    </span>
                  </div>
                </li>
              </ol>
            </section>

            {/* Working WebP Converter Preview Sandbox */}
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
                Test automatic proportional scaling (max width 1920px) and 85% WebP encoding locally in your browser before connecting Supabase.
              </p>

              <div className="mt-6">
                <label
                  htmlFor="admin-webp-file"
                  className="flex min-h-[116px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/30 bg-[#07080B] px-5 py-6 text-center transition-colors hover:border-[#1D4ED8]"
                >
                  <span className="text-sm font-bold text-[#F8FAFC]">
                    {converting ? 'Converting image to WebP...' : 'Choose PNG, JPG, or BMP image'}
                  </span>
                  <span className="mt-1 text-xs text-[#94A3B8]">
                    Resizes proportionally to max 1920px width and compresses at 85% WebP
                  </span>
                </label>
                <input
                  id="admin-webp-file"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/bmp"
                  onChange={(e) => void handleImageSelect(e)}
                  className="sr-only"
                />
              </div>

              {webpError && (
                <p role="alert" className="mt-3 text-xs font-semibold text-[#FCA5A5]">
                  {webpError}
                </p>
              )}

              {webpResult && (
                <div
                  id="webp-preview-card"
                  className="mt-5 overflow-hidden rounded-2xl border border-white/12 bg-[#07080B]"
                >
                  <div className="aspect-[16/10] w-full bg-[#07080B] p-3">
                    <img
                      src={webpResult.previewUrl}
                      alt={`WebP preview for ${webpResult.fileName}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-t border-white/12 p-4 text-xs sm:grid-cols-4">
                    <div>
                      <span className="block text-[#94A3B8]">Original</span>
                      <strong className="mt-0.5 block text-[#F8FAFC]">{formatBytes(webpResult.originalSize)}</strong>
                    </div>
                    <div>
                      <span className="block text-[#94A3B8]">WebP Output</span>
                      <strong className="mt-0.5 block text-[#60A5FA]">{formatBytes(webpResult.webpSize)}</strong>
                    </div>
                    <div>
                      <span className="block text-[#94A3B8]">Savings</span>
                      <strong className="mt-0.5 block text-[#86EFAC]">{webpResult.savingsPercent}%</strong>
                    </div>
                    <div>
                      <span className="block text-[#94A3B8]">Dimensions</span>
                      <strong className="mt-0.5 block text-[#F8FAFC]">
                        {webpResult.width}x{webpResult.height}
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
              Public visitors have read-only access. Sign in with your Supabase Auth credentials to publish or remove work.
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
              <code className="text-[#F8FAFC]">app_metadata.role = &quot;admin&quot;</code> claim required to publish or delete portfolio items.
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
          /* Authenticated CMS Workspace */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Panel B: Publish Work */}
            <section
              aria-labelledby="publish-work-heading"
              className="rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8 lg:col-span-5"
            >
              <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[#60A5FA]">
                Publish Work
              </p>
              <h2 id="publish-work-heading" className="mt-1.5 text-2xl font-extrabold tracking-tight">
                Add New Portfolio Entry
              </h2>

              <form onSubmit={(e) => void handlePublish(e)} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="cms-index" className="block text-sm font-semibold">
                      Index
                    </label>
                    <input
                      id="cms-index"
                      type="text"
                      value={indexNumber}
                      onChange={(e) => setIndexNumber(e.target.value)}
                      placeholder="01"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cms-title" className="block text-sm font-semibold">
                      Project Title *
                    </label>
                    <input
                      id="cms-title"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Project or client name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cms-category" className="block text-sm font-semibold">
                      Category
                    </label>
                    <select
                      id="cms-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={inputClass}
                    >
                      {ADMIN_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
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

                <div className="pt-1">
                  <label className="inline-flex min-h-[44px] items-center gap-3 text-sm font-medium text-[#F8FAFC]">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span>Feature in Selected Projects carousel</span>
                  </label>
                </div>

                <div>
                  <label htmlFor="cms-description" className="block text-sm font-semibold">
                    Description
                  </label>
                  <textarea
                    id="cms-description"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Concise concept and case study summary"
                    className={inputClass}
                  />
                </div>

                {/* WebP Dropzone */}
                <div>
                  <span className="block text-sm font-semibold">Primary Artwork (Auto-WebP) *</span>
                  <label
                    htmlFor="admin-webp-file"
                    className="mt-2 flex min-h-[104px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/30 bg-[#07080B] px-4 py-5 text-center transition-colors hover:border-[#1D4ED8]"
                  >
                    <span className="text-sm font-bold text-[#F8FAFC]">
                      {converting ? 'Converting to WebP...' : 'Select PNG, JPG, or BMP image'}
                    </span>
                    <span className="mt-1 text-xs text-[#94A3B8]">
                      Max 1920px width, 85% quality .webp
                    </span>
                  </label>
                  <input
                    id="admin-webp-file"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/bmp"
                    onChange={(e) => void handleImageSelect(e)}
                    className="sr-only"
                  />
                </div>

                {webpError && (
                  <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
                    {webpError}
                  </p>
                )}

                {webpResult && (
                  <div
                    id="webp-preview-card"
                    className="overflow-hidden rounded-2xl border border-white/12 bg-[#07080B]"
                  >
                    <div className="flex items-center justify-between border-b border-white/12 px-4 py-2 text-xs">
                      <span className="truncate font-semibold text-[#F8FAFC]">{webpResult.fileName}</span>
                      <button
                        type="button"
                        onClick={clearSelectedImage}
                        aria-label="Remove selected WebP preview"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#94A3B8] hover:text-white"
                      >
                        <CloseIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="aspect-[16/10] w-full p-2.5">
                      <img
                        src={webpResult.previewUrl}
                        alt={`WebP preview for ${webpResult.fileName}`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 border-t border-white/12 px-4 py-2.5 text-xs">
                      <div>
                        <span className="block text-[#94A3B8]">Original</span>
                        <strong>{formatBytes(webpResult.originalSize)}</strong>
                      </div>
                      <div>
                        <span className="block text-[#94A3B8]">WebP</span>
                        <strong className="text-[#60A5FA]">{formatBytes(webpResult.webpSize)}</strong>
                      </div>
                      <div>
                        <span className="block text-[#94A3B8]">Saved</span>
                        <strong className="text-[#86EFAC]">{webpResult.savingsPercent}%</strong>
                      </div>
                    </div>
                  </div>
                )}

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
                  disabled={publishing || converting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <CheckIcon className="h-4 w-4" />
                  <span>{publishing ? 'Uploading & Publishing...' : 'Publish Project'}</span>
                </button>
              </form>
            </section>

            {/* Panel C: Database Records */}
            <section
              aria-labelledby="records-heading"
              className="rounded-3xl border border-white/12 bg-[#0F1219] p-6 sm:p-8 lg:col-span-7"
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

              {recordsError && (
                <div role="alert" className="mt-5 rounded-2xl border border-[#FCA5A5]/40 bg-[#07080B] p-4 text-xs text-[#FCA5A5]">
                  <p className="m-0 font-semibold">{recordsError}</p>
                </div>
              )}

              {loadingRecords ? (
                <div role="status" className="mt-6 py-10 text-center text-sm text-[#94A3B8]">
                  Loading records from Supabase...
                </div>
              ) : records.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#07080B] px-6 py-12 text-center">
                  <p className="m-0 text-base font-bold text-[#F8FAFC]">No cloud projects published yet.</p>
                  <p className="mt-1.5 text-sm text-[#94A3B8]">
                    Use the Publish Work panel on the left to upload your first WebP portfolio item.
                  </p>
                </div>
              ) : (
                <ul className="mt-5 divide-y divide-white/12">
                  {records.map((rec) => {
                    const isConfirming = confirmDeleteId === rec.id;
                    const isDeleting = deletingId === rec.id;
                    return (
                      <li key={rec.id} className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-center gap-4">
                          <img
                            src={rec.image_url}
                            alt={rec.title}
                            width={96}
                            height={72}
                            className="h-16 w-20 shrink-0 rounded-xl border border-white/12 bg-[#07080B] object-cover"
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold text-[#60A5FA]">{rec.index_number}</span>
                              <span className="rounded-full border border-[#1D4ED8] px-2 py-0.5 text-[11px] font-semibold text-[#60A5FA]">
                                {rec.status}
                              </span>
                            </div>
                            <h3 className="mt-1 truncate text-base font-extrabold text-[#F8FAFC]">
                              {rec.title}
                            </h3>
                            <p className="m-0 truncate text-xs text-[#94A3B8]">{rec.category}</p>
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
                                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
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
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(rec.id)}
                              className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-xs font-bold text-[#F8FAFC] transition-colors hover:border-[#FCA5A5] hover:text-[#FCA5A5]"
                            >
                              Delete
                            </button>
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
