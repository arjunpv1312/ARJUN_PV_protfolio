import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, FileText, Mail } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '../data/portfolio';
import { SafeImage } from './SafeImage';
import { MagneticWrap } from './MagneticButton';
import { AnimatedCounter } from './AnimatedCounter';

const HEADLINE_WORDS = PROFILE.headline.split(' ');
const ACCENT_WORD_INDICES = new Set([1, 2, 3]); // Highlights "AI, LLM &"

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cachedRectRef = useRef<{
    heroLeft: number;
    heroTop: number;
    sceneLeft: number;
    sceneTop: number;
    sceneWidth: number;
    sceneHeight: number;
  } | null>(null);
  const rafRef = useRef<number>(0);
  const pendingPointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const clearCache = () => {
      cachedRectRef.current = null;
    };
    window.addEventListener('resize', clearCache, { passive: true });
    window.addEventListener('scroll', clearCache, { passive: true });
    return () => {
      window.removeEventListener('resize', clearCache);
      window.removeEventListener('scroll', clearCache);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const ensureRectCache = () => {
    if (cachedRectRef.current || !heroRef.current || !sceneRef.current) return;
    const h = heroRef.current.getBoundingClientRect();
    const s = sceneRef.current.getBoundingClientRect();
    cachedRectRef.current = {
      heroLeft: h.left,
      heroTop: h.top,
      sceneLeft: s.left,
      sceneTop: s.top,
      sceneWidth: Math.max(s.width, 1),
      sceneHeight: Math.max(s.height, 1),
    };
  };

  const applyPointerFrame = () => {
    rafRef.current = 0;
    const pt = pendingPointerRef.current;
    if (!pt) return;
    ensureRectCache();
    const rect = cachedRectRef.current;
    if (!rect) return;

    if (spotlightRef.current) {
      const sx = pt.x - rect.heroLeft;
      const sy = pt.y - rect.heroTop;
      spotlightRef.current.style.background = `radial-gradient(540px circle at ${sx}px ${sy}px, var(--theme-ambient-a), transparent 66%)`;
    }

    if (cardRef.current) {
      const nx = (pt.x - rect.sceneLeft) / rect.sceneWidth - 0.5;
      const ny = (pt.y - rect.sceneTop) / rect.sceneHeight - 0.5;
      const clampedX = Math.max(-0.6, Math.min(0.6, nx));
      const clampedY = Math.max(-0.6, Math.min(0.6, ny));
      const rotateY = clampedX * 11; // max ~±6.6deg
      const rotateX = -clampedY * 11;
      cardRef.current.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    }
  };

  const handlePointerEnter = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ensureRectCache();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pendingPointerRef.current = { x: e.clientX, y: e.clientY };
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(applyPointerFrame);
    }
  };

  const handlePointerLeave = () => {
    pendingPointerRef.current = null;
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.background = 'transparent';
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-slate-200/80 pt-24 dark:border-white/10"
    >
      {/* Subtle architectural dot matrix & interactive ambient spotlight */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0 opacity-60 dark:opacity-55" />
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-8 md:px-8 md:pb-16 md:pt-14">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Hierarchy with Staggered Kinetic Reveal */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400"
            >
              {PROFILE.role} · Open to AI Engineer Roles
            </motion.p>

            <h1
              aria-label={PROFILE.headline}
              className="text-4xl font-bold leading-[1.06] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.7rem]"
            >
              {HEADLINE_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  aria-hidden="true"
                  className="mr-[0.26em] inline-block overflow-hidden align-top pb-1"
                >
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.05 + idx * 0.065,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block will-change-transform ${
                      ACCENT_WORD_INDICES.has(idx) ? 'hero-accent-text' : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg"
            >
              {PROFILE.lead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap strength={0.26}>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.2}>
                <a
                  href={PROFILE.resumePage}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:bg-[#0C1018] dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
                >
                  <FileText className="h-4 w-4" />
                  <span>View Resume (Print/PDF)</span>
                </a>
              </MagneticWrap>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-slate-600 transition hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
              >
                <Mail className="h-4 w-4" />
                <span>Get in Touch</span>
              </a>
            </motion.div>
          </div>

          {/* Right Lightweight 3D CSS/SVG Depth Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <div ref={sceneRef} className="hero-3d-scene w-full max-w-[340px]">
              <div
                ref={cardRef}
                className="hero-3d-card relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white/88 p-7 shadow-lg dark:border-white/12 dark:bg-[#0C1018]/90 md:p-8"
              >
                {/* Back SVG Precision Orbital Geometry */}
                <svg
                  viewBox="0 0 320 320"
                  aria-hidden="true"
                  className="hero-3d-layer-back pointer-events-none absolute -top-2 h-[290px] w-[290px] opacity-80 sm:h-[312px] sm:w-[312px]"
                >
                  <g className="hero-orbit-ring">
                    <circle
                      cx="160"
                      cy="160"
                      r="146"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.9"
                      strokeDasharray="6 10"
                      className="text-sky-600/35 dark:text-sky-400/30"
                    />
                    <circle
                      cx="160"
                      cy="14"
                      r="4"
                      className="fill-sky-600 dark:fill-sky-400"
                    />
                    <circle
                      cx="306"
                      cy="160"
                      r="3"
                      className="fill-sky-700/70 dark:fill-sky-300/80"
                    />
                  </g>
                  <g className="hero-orbit-ring-reverse">
                    <circle
                      cx="160"
                      cy="160"
                      r="128"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.8"
                      strokeDasharray="2 8"
                      className="text-slate-400/45 dark:text-white/20"
                    />
                    <circle
                      cx="160"
                      cy="288"
                      r="3"
                      className="fill-sky-500/80 dark:fill-sky-400/70"
                    />
                  </g>
                </svg>

                {/* Subtle Back Ambient Rim Halo */}
                <div
                  aria-hidden="true"
                  className="hero-3d-layer-back pointer-events-none absolute left-1/2 top-8 h-56 w-56 -translate-x-1/2 rounded-full blur-2xl sm:h-64 sm:w-64"
                  style={{
                    background:
                      'radial-gradient(circle, var(--theme-ambient-a) 0%, transparent 72%)',
                  }}
                />

                {/* Mid-Plane Circular Portrait */}
                <div className="hero-3d-layer-mid relative aspect-square w-52 overflow-hidden rounded-full border-2 border-sky-600/80 shadow-[0_18px_46px_rgba(2,132,199,0.2)] dark:border-sky-400/80 dark:shadow-[0_18px_50px_rgba(14,165,233,0.24)] sm:w-60">
                  <SafeImage
                    src={PROFILE.headshot}
                    alt="Portrait headshot of Arjun PV"
                    fallbackLabel={PROFILE.name}
                    fallbackVariant="avatar"
                    width={240}
                    height={240}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                {/* Front-Plane Identity Caption */}
                <div className="hero-3d-layer-front mt-6 text-center">
                  <p className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    B.Tech AI &amp; DS · JCT College · CGPA 8.01
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    Google Student Ambassador · GfG Campus Mantri
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Metrics Row (separated stats, honest labels) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10 md:grid-cols-4 md:divide-x md:divide-y-0"
        >
          {PROFILE.metrics.map((m) => (
            <div key={m.label} className="px-4 py-5 first:pl-0 md:px-6 md:py-6">
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums dark:text-white md:text-3xl">
                <AnimatedCounter value={m.value} />
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {m.label}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-slate-600 dark:text-slate-400">
                {m.context}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="mt-6 flex justify-center md:justify-end">
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Subtle Marquee Section Divider */}
      <div
        className="overflow-hidden border-t border-slate-200/80 bg-white py-3 dark:border-white/10 dark:bg-[#080B12]"
        aria-hidden="true"
      >
        <div className="marquee-track flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-600 dark:text-slate-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-sky-600 dark:text-sky-400">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
