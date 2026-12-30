import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DocumentModal, type ActiveDocument } from './components/DocumentModal';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });
  const [activeDoc, setActiveDoc] = useState<ActiveDocument | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      try {
        localStorage.setItem('color-theme', 'dark');
      } catch {
        // ignore storage errors
      }
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('color-theme', 'light');
      } catch {
        // ignore storage errors
      }
    }
  }, [isDark]);

  // Tasteful click ripple feedback without hiding the native system cursor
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

    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#050508] dark:text-[#F1F5F9]">
        <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
        <main>
          <Hero />
          <AboutSection />
          <ExperienceSection onOpenDocument={setActiveDoc} />
          <ProjectsSection />
          <CredentialsSection onOpenDocument={setActiveDoc} />
          <ContactSection />
        </main>
        <Footer />
        <DocumentModal doc={activeDoc} onClose={() => setActiveDoc(null)} />
      </div>
    </MotionConfig>
  );
}
