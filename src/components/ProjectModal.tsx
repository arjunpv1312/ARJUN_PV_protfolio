import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PROJECT_CASE_DETAILS, type ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  projects: ProjectItem[];
  currentIndex: number | null;
  onNavigate: (nextIndex: number) => void;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  projects,
  currentIndex,
  onNavigate,
  onClose,
}) => {
  const isOpen = currentIndex !== null && projects[currentIndex] !== undefined;
  const project = isOpen ? projects[currentIndex] : null;
  const details = project ? PROJECT_CASE_DETAILS[project.id] : null;
  const hasMultiple = projects.length > 1;
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen && document.activeElement instanceof HTMLElement) {
      openerRef.current = document.activeElement;
    }
    return () => {
      if (isOpen && openerRef.current && document.body.contains(openerRef.current)) {
        openerRef.current.focus();
      }
    };
  }, [isOpen]);

  const goPrev = () => {
    if (currentIndex === null || !hasMultiple) return;
    onNavigate((currentIndex - 1 + projects.length) % projects.length);
  };

  const goNext = () => {
    if (currentIndex === null || !hasMultiple) return;
    onNavigate((currentIndex + 1) % projects.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple && currentIndex !== null) {
        onNavigate((currentIndex - 1 + projects.length) % projects.length);
      }
      if (e.key === 'ArrowRight' && hasMultiple && currentIndex !== null) {
        onNavigate((currentIndex + 1) % projects.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, hasMultiple, currentIndex, projects.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && currentIndex !== null && (
        <motion.div
          key="project-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.aside
            key="project-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36, mass: 0.9 }}
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-slate-200 bg-white shadow-2xl dark:border-white/12 dark:bg-[#0C1018]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-white/10">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    Case Study · {project.year}
                  </span>
                  {hasMultiple && (
                    <span className="text-slate-500 tabular-nums dark:text-slate-400">
                      · {currentIndex + 1} / {projects.length}
                    </span>
                  )}
                </div>
                <h3
                  id="project-drawer-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {project.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous project"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/12 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next project"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/12 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex-1 space-y-6 overflow-y-auto px-6 py-6"
              >
                {project.award && (
                  <p className="flex items-center gap-2 font-serif text-sm italic text-amber-700 dark:text-amber-300">
                    <Award className="h-4 w-4 shrink-0 not-italic" />
                    <span>{project.award}</span>
                  </p>
                )}

                {/* Metrics + Role */}
                <div className="grid grid-cols-1 gap-4 border-y border-slate-200 py-4 dark:border-white/10 sm:grid-cols-3">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums dark:text-white">
                        {m.value}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {m.label}
                      </p>
                    </div>
                  ))}
                  {details && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Role &amp; Scope
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-snug text-slate-800 dark:text-slate-200">
                        {details.role}
                      </p>
                    </div>
                  )}
                </div>

                {/* Architecture Flow */}
                {details && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#050508]">
                    <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Architecture Flow</span>
                    </p>
                    <p className="font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {details.architecture}
                    </p>
                  </div>
                )}

                {/* Problem / Solution / Impact */}
                <div className="space-y-5">
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Problem
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Solution
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Impact
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.impact}
                    </p>
                  </div>
                </div>

                {/* Engineering Highlights */}
                {details && details.highlights.length > 0 && (
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Engineering Highlights
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      {details.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Stack
                  </h4>
                  <p className="mt-1.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                    {project.stack}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-6 py-4 dark:border-white/10 dark:bg-[#080B12]">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:bg-[#0C1018] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View Source Code</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                Close (ESC)
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
