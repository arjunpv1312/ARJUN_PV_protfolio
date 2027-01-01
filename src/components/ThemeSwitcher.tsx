import React, { useEffect, useRef, useState } from 'react';
import { Check, Palette } from 'lucide-react';
import { THEMES, THEME_MAP, type ThemeId } from '../data/themes';

interface ThemeSwitcherProps {
  activeTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  compact?: boolean;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  activeTheme,
  onSelectTheme,
  compact = false,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = THEME_MAP[activeTheme];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const currentIndex = itemRefs.current.findIndex(
          (el) => el === document.activeElement
        );
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const base = currentIndex === -1 ? 0 : currentIndex;
        const nextIndex = (base + dir + THEMES.length) % THEMES.length;
        itemRefs.current[nextIndex]?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        window.requestAnimationFrame(() => {
          const activeIdx = THEMES.findIndex((t) => t.id === activeTheme);
          itemRefs.current[Math.max(activeIdx, 0)]?.focus();
        });
      }
      return next;
    });
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change color theme (current: ${current.name})`}
        className={`inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 text-xs font-medium text-slate-700 transition hover:border-sky-600 hover:text-slate-950 dark:border-white/12 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-white ${
          compact ? 'w-9 justify-center px-0' : 'px-3'
        }`}
      >
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/15 dark:ring-white/25"
          style={{
            background: `linear-gradient(135deg, ${current.swatches[1]} 0%, ${current.swatches[2]} 100%)`,
          }}
        />
        {!compact && <span>{current.shortLabel}</span>}
        {compact && <Palette className="sr-only h-4 w-4" />}
      </button>

      {open && (
        <div
          role="radiogroup"
          aria-label="Color themes"
          className="absolute right-0 z-[70] mt-2 w-64 rounded-xl border border-slate-200 bg-white/96 p-1.5 shadow-xl backdrop-blur-md dark:border-white/12 dark:bg-[#0C1018]/96"
        >
          <p className="px-2.5 pb-1.5 pt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Ambient Themes
          </p>
          <div className="space-y-0.5">
            {THEMES.map((theme, idx) => {
              const isSelected = theme.id === activeTheme;
              return (
                <button
                  key={theme.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    onSelectTheme(theme.id);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition ${
                    isSelected
                      ? 'bg-sky-50 text-slate-950 dark:bg-sky-500/15 dark:text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/6'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 overflow-hidden rounded-md border border-slate-300/70 dark:border-white/20"
                  >
                    <span className="h-full w-1/2" style={{ backgroundColor: theme.swatches[0] }} />
                    <span
                      className="h-full w-1/2"
                      style={{
                        background: `linear-gradient(180deg, ${theme.swatches[1]} 0%, ${theme.swatches[2]} 100%)`,
                      }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold">
                      {theme.name}
                    </span>
                    <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {theme.description}
                    </span>
                  </span>
                  {isSelected && (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-sky-700 dark:text-sky-400"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
