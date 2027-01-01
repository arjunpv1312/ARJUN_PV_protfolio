import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { AboutSection } from './components/AboutSection';
import { TimelineSection } from './components/TimelineSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ImpactSection } from './components/ImpactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ArchitecturePipelineSection } from './components/ArchitecturePipelineSection';
import { FloatingDock } from './components/FloatingDock';
import type { ActiveDocument } from './components/DocumentModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PROJECTS } from './data/portfolio';
import {
  applyThemeToDocument,
  getInitialThemeId,
  type ThemeId,
} from './data/themes';

const LazyDocumentModal = lazy(() =>
  import('./components/DocumentModal').then((m) => ({ default: m.DocumentModal }))
);
const LazyProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

const VALID_PATHS = new Set(['/', '/index.html']);

export default function App() {
  const [activeTheme, setActiveTheme] = useState<ThemeId>(getInitialThemeId);

  const [isNotFound] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !VALID_PATHS.has(window.location.pathname);
  });

  const [docList, setDocList] = useState<ActiveDocument[]>([]);
  const [docIndex, setDocIndex] = useState<number | null>(null);
  const [projectIndex, setProjectIndex] = useState<number | null>(null);

  const openDocumentCollection = useCallback(
    (docs: ActiveDocument[], index: number) => {
      setDocList(docs);
      setDocIndex(index);
    },
    []
  );

  const closeDocumentModal = useCallback(() => {
    setDocIndex(null);
  }, []);

  useEffect(() => {
    applyThemeToDocument(activeTheme);
  }, [activeTheme]);

  // Handle unknown hash fragments gracefully without console errors or broken scroll
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#') return;
      const targetId = hash.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Tasteful click ripple feedback honoring prefers-reduced-motion (transform + opacity only)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const ring = document.createElement('span');
      ring.setAttribute('aria-hidden', 'true');
      ring.style.position = 'fixed';
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      ring.style.width = '10px';
      ring.style.height = '10px';
      ring.style.borderRadius = '9999px';
      ring.style.border = '1.5px solid rgba(14, 165, 233, 0.7)';
      ring.style.pointerEvents = 'none';
      ring.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.zIndex = '9999';
      document.body.appendChild(ring);

      const anim = ring.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0.8)', opacity: 0.75 },
          { transform: 'translate(-50%, -50%) scale(4.2)', opacity: 0 },
        ],
        { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      anim.onfinish = () => ring.remove();
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  if (isNotFound) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-6 text-center text-[#0F172A] dark:bg-[#050508] dark:text-[#F1F5F9]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
            404 · Page Not Found
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400">
            The link you followed may be outdated or misspelled. Head back to Arjun PV&apos;s portfolio to view projects, experience, and verified credentials.
          </p>
          <a
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </a>
        </div>
      </MotionConfig>
    );
  }

  return (
    <ErrorBoundary variant="page">
      <MotionConfig reducedMotion="user">
        <div className="theme-canvas relative min-h-screen text-[#0F172A] dark:text-[#F1F5F9]">
          <div className="ambient-backdrop" aria-hidden="true" />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <div className="relative z-10">
            <Header activeTheme={activeTheme} onSelectTheme={setActiveTheme} />
            <main id="main-content" tabIndex={-1} className="outline-none">
            <Hero />
            <ErrorBoundary label="Featured certificates">
              <FeaturedCarousel onOpenCollection={openDocumentCollection} />
            </ErrorBoundary>
            <AboutSection />
            <TimelineSection onOpenCollection={openDocumentCollection} />
            <ExperienceSection onOpenCollection={openDocumentCollection} />
            <ErrorBoundary label="AI Architecture Pipeline">
              <ArchitecturePipelineSection />
            </ErrorBoundary>
            <ErrorBoundary label="Projects section">
              <ProjectsSection onOpenProject={setProjectIndex} />
            </ErrorBoundary>
            <ErrorBoundary label="NGO & Social Impact section">
              <ImpactSection onOpenCollection={openDocumentCollection} />
            </ErrorBoundary>
            <ErrorBoundary label="Credentials archive">
              <CredentialsSection onOpenCollection={openDocumentCollection} />
            </ErrorBoundary>
            <ContactSection />
          </main>
          <Footer />
          <FloatingDock />
          <OfflineIndicator />
          {docIndex !== null && (
            <ErrorBoundary
              label="Document viewer"
              resetKey={docIndex}
              onReset={closeDocumentModal}
            >
              <Suspense fallback={null}>
                <LazyDocumentModal
                  items={docList}
                  currentIndex={docIndex}
                  onNavigate={setDocIndex}
                  onClose={closeDocumentModal}
                />
              </Suspense>
            </ErrorBoundary>
          )}
          {projectIndex !== null && (
            <ErrorBoundary
              label="Project case study viewer"
              resetKey={projectIndex}
              onReset={() => setProjectIndex(null)}
            >
              <Suspense fallback={null}>
                <LazyProjectModal
                  projects={PROJECTS}
                  currentIndex={projectIndex}
                  onNavigate={setProjectIndex}
                  onClose={() => setProjectIndex(null)}
                />
              </Suspense>
            </ErrorBoundary>
          )}
          </div>
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
