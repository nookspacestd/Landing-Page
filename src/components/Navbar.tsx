'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

export type NavSectionId = 'home' | 'work' | 'services' | 'about' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSoundClick: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ activeSection, theme, onToggleTheme, onSoundClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        drawerRef.current &&
        !drawerRef.current.contains(target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="site-navbar sticky top-0 z-50 border-b border-[var(--navbar-border)] bg-[var(--navbar-bg)] text-[var(--navbar-text)]">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => onSoundClick()}
          className="inline-flex min-h-[44px] items-center rounded-md px-1 text-xl font-extrabold tracking-[-0.04em] text-[var(--royal-primary)] transition-opacity hover:opacity-85"
        >
          Nookspace
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => onSoundClick()}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border border-[var(--royal-primary)] text-[var(--royal-primary)]'
                    : 'border border-transparent text-[var(--navbar-text)] hover:text-[var(--royal-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={() => {
              onSoundClick();
              onToggleTheme();
            }}
            aria-label={theme === 'dark' ? 'Switch to Crisp Light Mode' : 'Switch to Obsidian Dark Mode'}
            aria-pressed={theme === 'light'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--band-contrast-border-control)] bg-transparent text-[var(--navbar-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--royal-primary)]"
          >
            {theme === 'dark' ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            id="mobile-menu-toggle"
            onClick={() => {
              onSoundClick();
              setMenuOpen((prev) => !prev);
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--band-contrast-border-control)] bg-transparent px-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[var(--navbar-text)] transition-colors hover:border-[var(--royal-primary)] hover:text-[var(--royal-primary)] md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          className="border-t border-[var(--navbar-border)] bg-[var(--navbar-bg)] px-4 pb-5 pt-3 shadow-xl md:hidden"
        >
          <ul className="mx-auto flex max-w-[1280px] flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      onSoundClick();
                      setMenuOpen(false);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--royal-primary)] text-white'
                        : 'text-[var(--navbar-text)] hover:bg-black/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="text-[11px] uppercase tracking-wider">Active</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
