import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const DOCK_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'projects', label: 'Projects' },
  { id: 'impact', label: 'Impact' },
  { id: 'credentials', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

export const FloatingDock: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    let rafId = 0;
    let offsets: { id: string; top: number }[] = [];

    const measure = () => {
      offsets = DOCK_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.offsetTop - 220 : Number.POSITIVE_INFINITY,
        };
      });
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const nearBottom = y + window.innerHeight >= docHeight - 120;
      setVisible(y > 380 && !nearBottom);

      let current = 'about';
      for (const item of offsets) {
        if (y >= item.top) current = item.id;
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setActiveId(id);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick section jump"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-1/2 z-40 max-w-[calc(100vw-24px)] -translate-x-1/2 rounded-full border border-slate-200 bg-white p-1 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#0C1018]"
        >
          <div className="flex items-center gap-0.5 overflow-x-auto [scrollbar-width:none]">
            {DOCK_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold transition sm:px-3.5 sm:text-xs ${
                    isActive
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floating-dock-active"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-sky-500"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
