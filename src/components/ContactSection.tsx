'use client';

import React, { useEffect, useRef, useState } from 'react';
import { OWNER_PROFILE, WHATSAPP_BASE_URL, WHATSAPP_NUMBER } from '@/data/portfolio';
import { ArrowRightIcon, MailIcon } from './Icons';

interface ContactSectionProps {
  selectedService: string;
  onSoundClick: () => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  notes?: string;
}

export default function ContactSection({ selectedService, onSoundClick }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [service, setService] = useState(selectedService || 'Brand Identity');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formStatus, setFormStatus] = useState('');
  const [submittedDraft, setSubmittedDraft] = useState<{ summary: string; waUrl: string } | null>(null);
  const [copyState, setCopyState] = useState<{ message: string; isError: boolean; copied: boolean }>({
    message: '',
    isError: false,
    copied: false
  });

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const notesRef = useRef<HTMLTextAreaElement | null>(null);
  const waDraftRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmittedDraft(null);
    }
  }, [selectedService]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSoundClick();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedOrg = organisation.trim();
    const trimmedBudget = budget.trim();
    const trimmedNotes = notes.trim();

    const nextErrors: FieldErrors = {};
    let firstInvalidRef: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null> | null = null;

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name or brand.';
      firstInvalidRef = firstInvalidRef || nameRef;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
      firstInvalidRef = firstInvalidRef || emailRef;
    }

    if (trimmedNotes.length < 8) {
      nextErrors.notes = 'Please write a short project description (at least 8 characters).';
      firstInvalidRef = firstInvalidRef || notesRef;
    }

    setErrors(nextErrors);

    if (firstInvalidRef) {
      setFormStatus('Please check the highlighted form fields.');
      firstInvalidRef.current?.focus();
      return;
    }

    const lines = [
      'Hello Mustofa, I would like to discuss a project.',
      '',
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`
    ];
    if (trimmedOrg) lines.push(`Organisation: ${trimmedOrg}`);
    lines.push(`Service: ${service}`);
    if (trimmedBudget) lines.push(`Budget: ${trimmedBudget}`);
    lines.push('Project description:', trimmedNotes);

    const summary = lines.join('\n');
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;

    setFormStatus('');
    setSubmittedDraft({ summary, waUrl });
    setCopyState({ message: '', isError: false, copied: false });

    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      setCopyState({
        message: 'Browser blocked the new tab. Click "Open WhatsApp Draft" or copy the summary below.',
        isError: true,
        copied: false
      });
    }

    window.setTimeout(() => {
      waDraftRef.current?.focus();
    }, 50);
  };

  const handleCopyBrief = async () => {
    if (!submittedDraft) return;
    onSoundClick();

    let copied = false;
    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(submittedDraft.summary);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const temp = document.createElement('textarea');
      temp.value = submittedDraft.summary;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.top = '-9999px';
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      temp.setSelectionRange(0, submittedDraft.summary.length);
      try {
        copied = document.execCommand('copy') === true;
      } catch {
        copied = false;
      }
      temp.remove();
    }

    if (copied) {
      setCopyState({
        message: 'Brief summary copied to clipboard.',
        isError: false,
        copied: true
      });
      window.setTimeout(() => {
        setCopyState((prev) => ({ ...prev, copied: false }));
      }, 2200);
    } else {
      setCopyState({
        message: 'Automatic copy failed. Select and copy the summary text manually.',
        isError: true,
        copied: false
      });
    }
  };

  const handleReset = () => {
    onSoundClick();
    setName('');
    setEmail('');
    setOrganisation('');
    setBudget('');
    setNotes('');
    setErrors({});
    setFormStatus('');
    setSubmittedDraft(null);
    setCopyState({ message: '', isError: false, copied: false });
    window.setTimeout(() => {
      nameRef.current?.focus();
    }, 30);
  };

  const inputClasses =
    'mt-2 w-full rounded-xl border border-[var(--section-dark-border-control)] bg-[var(--section-dark-surface)] px-4 py-3 text-sm text-[var(--section-dark-text)] placeholder:text-[var(--section-dark-muted)] focus:border-[var(--royal-primary)] focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] py-16 text-[var(--section-dark-text)] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Intro & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-[var(--accent-on-section-dark)]">
              Start a Project
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.025em]"
            >
              Let&apos;s talk.
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--section-dark-muted)]">
              Share your brand goals, deliverables, and timeline. Submitting sends you straight to WhatsApp with your structured draft ready to review.
            </p>

            {/* Quick Action Pills */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onSoundClick()}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-[var(--section-dark-border-control)] bg-[var(--section-dark-surface)] py-1.5 pl-5 pr-2 text-sm font-bold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)]"
              >
                <span>Message on WhatsApp</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--royal-primary)] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </a>

              <a
                href={`mailto:${OWNER_PROFILE.channels.email}`}
                onClick={() => onSoundClick()}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--section-dark-border-control)] bg-transparent px-5 text-sm font-semibold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)] hover:bg-[var(--section-dark-surface)]"
              >
                <MailIcon className="h-4 w-4" />
                <span>Email me</span>
              </a>
            </div>
          </div>

          {/* Right Form or Draft Panel */}
          <div className="lg:col-span-7">
            {!submittedDraft ? (
              <form
                id="enquiry-form"
                noValidate
                onSubmit={handleSubmit}
                className="rounded-3xl border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-name" className="block text-sm font-semibold text-[var(--section-dark-text)]">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-enquiry-name' : undefined}
                      placeholder="Your name or brand"
                      className={inputClasses}
                    />
                    {errors.name && (
                      <p id="error-enquiry-name" role="alert" className="mt-1.5 text-xs font-semibold text-[var(--danger-text)]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-email" className="block text-sm font-semibold text-[var(--section-dark-text)]">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={emailRef}
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-enquiry-email' : undefined}
                      placeholder="email@example.com"
                      className={inputClasses}
                    />
                    {errors.email && (
                      <p id="error-enquiry-email" role="alert" className="mt-1.5 text-xs font-semibold text-[var(--danger-text)]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="enquiry-organisation" className="block text-sm font-semibold text-[var(--section-dark-text)]">
                      Organisation (optional)
                    </label>
                    <input
                      id="enquiry-organisation"
                      name="organisation"
                      type="text"
                      autoComplete="organization"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="Company or studio name"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-service" className="block text-sm font-semibold text-[var(--section-dark-text)]">
                      Service
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={inputClasses}
                    >
                      <option value="Brand Identity">Brand Identity</option>
                      <option value="Social Media Design">Social Media Design</option>
                      <option value="Poster & Promotional Design">Poster &amp; Promotional Design</option>
                      <option value="Combined Brand + Social Media Package">Combined Brand + Social Media Package</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="enquiry-budget" className="block text-sm font-semibold text-[var(--section-dark-text)]">
                      Budget (optional)
                    </label>
                    <input
                      id="enquiry-budget"
                      name="budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="Estimated project budget range"
                      className={inputClasses}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="enquiry-notes" className="block text-sm font-semibold text-[var(--section-dark-text)]">
                      Project description <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      ref={notesRef}
                      id="enquiry-notes"
                      name="notes"
                      rows={4}
                      required
                      value={notes}
                      onChange={(e) => {
                        setNotes(e.target.value);
                        if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
                      }}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={errors.notes ? 'error-enquiry-notes' : undefined}
                      placeholder="Describe your product, scope, or target launch date."
                      className={inputClasses}
                    />
                    {errors.notes && (
                      <p id="error-enquiry-notes" role="alert" className="mt-1.5 text-xs font-semibold text-[var(--danger-text)]">
                        {errors.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    id="enquiry-submit-btn"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--royal-primary)] px-7 text-sm font-bold text-white transition-colors hover:bg-[var(--royal-hover)]"
                  >
                    Send enquiry
                  </button>

                  {formStatus && (
                    <p role="status" aria-live="polite" className="m-0 text-xs font-semibold text-[var(--danger-text)]">
                      {formStatus}
                    </p>
                  )}
                </div>
              </form>
            ) : (
              <div
                id="brief-result-panel"
                className="rounded-3xl border border-[var(--section-dark-border)] bg-[var(--section-dark-surface)] p-6 sm:p-8"
              >
                <h3 className="m-0 text-xl font-extrabold tracking-tight text-[var(--section-dark-text)]">
                  Project Brief Ready to Send
                </h3>
                <p role="status" aria-live="polite" className="mt-2 text-sm text-[var(--section-dark-muted)]">
                  WhatsApp has been opened with your brief draft. Review and tap Send in WhatsApp, or use the actions below.
                </p>

                <pre
                  id="brief-summary-preview"
                  className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-[var(--section-dark-border)] bg-[var(--section-dark-bg)] p-4 text-xs leading-relaxed text-[var(--section-dark-text)] sm:text-sm"
                >
                  {submittedDraft.summary}
                </pre>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    ref={waDraftRef}
                    id="whatsapp-draft-link"
                    href={submittedDraft.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--royal-primary)] px-5 text-sm font-bold text-white transition-colors hover:bg-[var(--royal-hover)]"
                  >
                    Open WhatsApp Draft
                  </a>

                  <button
                    type="button"
                    id="copy-brief-summary-btn"
                    onClick={() => void handleCopyBrief()}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--section-dark-border-control)] bg-transparent px-5 text-sm font-semibold text-[var(--section-dark-text)] transition-colors hover:border-[var(--royal-primary)]"
                  >
                    {copyState.copied ? 'Copied' : 'Copy Brief Summary'}
                  </button>

                  <button
                    type="button"
                    id="reset-brief-form-btn"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--section-dark-border)] px-5 text-sm font-semibold text-[var(--section-dark-muted)] transition-colors hover:text-[var(--section-dark-text)]"
                  >
                    Reset Form
                  </button>
                </div>

                {copyState.message && (
                  <p
                    id="brief-copy-feedback"
                    role="status"
                    aria-live="polite"
                    className={`mt-3 text-xs font-semibold ${
                      copyState.isError ? 'text-[var(--danger-text)]' : 'text-[var(--success-text)]'
                    }`}
                  >
                    {copyState.message}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
