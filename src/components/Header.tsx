import React, { useEffect, useRef, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#credentials', id: 'credentials', label: 'Credentials' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ isDark, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Single passive scroll listener batched via requestAnimationFrame with cached section offsetTop values
  useEffect(() => {
    let dirty = false;
    let rafId = 0;
    let maxScroll = 1;
    let sectionOffsets: { id: string; top: number }[] = [];

    const measureLayout = () => {
      maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      sectionOffsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        return {
          id: link.id,
          top: el ? el.offsetTop - 140 : Number.POSITIVE_INFINITY,
        };
      });
    };

    const applyScrollFrame = () => {
      rafId = 0;
      if (!dirty) return;
      dirty = false;

      const y = window.scrollY;
      setScrolled(y > 24);

      if (progressBarRef.current) {
        const ratio = Math.min(Math.max(y / maxScroll, 0), 1);
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      let current = '';
      for (let i = 0; i < sectionOffsets.length; i++) {
        if (y >= sectionOffsets[i].top) {
          current = sectionOffsets[i].id;
        }
      }
      setActiveId(current);
    };

    const scheduleUpdate = () => {
      dirty = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyScrollFrame);
      }
    };

    const onResize = () => {
      measureLayout();
      scheduleUpdate();
    };

    measureLayout();
    scheduleUpdate();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-[#F8FAFC]/92 backdrop-blur-md dark:border-white/10 dark:bg-[#050508]/92'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Scroll progress bar updated solely via transform: scaleX(...) in the single rAF loop */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="h-[2px] origin-left bg-sky-600 will-change-transform dark:bg-sky-400"
        style={{ transform: 'scaleX(0)' }}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 font-mono text-xs font-semibold text-sky-700 dark:border-white/15 dark:text-sky-400">
            {PROFILE.monogram}
          </span>
          <span className="whitespace-nowrap">{PROFILE.name}</span>
        </a>

        {/* Zone 2: Primary navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap text-sm font-medium transition ${
                  isActive
                    ? 'text-sky-700 dark:text-sky-400'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme & Resume CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href={PROFILE.resumePage}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-[#F8FAFC] px-5 py-4 dark:border-white/10 dark:bg-[#050508] md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-slate-100 dark:hover:bg-white/5 ${
                  activeId === link.id
                    ? 'text-sky-700 dark:text-sky-400'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePage}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
            >
              <FileText className="h-4 w-4" />
              <span>View Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
