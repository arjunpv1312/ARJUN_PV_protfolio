import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, FileText, Mail } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '../data/portfolio';
import { SafeImage } from './SafeImage';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current || !spotlightRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(14, 165, 233, 0.11), transparent 65%)`;
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-b border-slate-200/80 pt-24 dark:border-white/10"
    >
      {/* Subtle architectural dot matrix & interactive ambient spotlight */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0 opacity-60 dark:opacity-50" />
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-8 md:px-8 md:pb-16 md:pt-14">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400"
            >
              {PROFILE.role} · Open to Internships &amp; Collabs
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-bold leading-[1.06] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.65rem]"
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg"
            >
              {PROFILE.lead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE.resumePage}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:bg-[#0C1018] dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume (Print/PDF)</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-slate-600 transition hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
              >
                <Mail className="h-4 w-4" />
                <span>Get in Touch</span>
              </a>
            </motion.div>
          </div>

          {/* Right Executive Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <div className="relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white/90 p-7 shadow-sm dark:border-white/10 dark:bg-[#0C1018]/90 md:p-8">
              <div className="relative aspect-square w-56 overflow-hidden rounded-full border-2 border-sky-600/80 shadow-[0_14px_40px_rgba(2,132,199,0.16)] dark:border-sky-400/80 dark:shadow-[0_14px_44px_rgba(14,165,233,0.22)] sm:w-64">
                <SafeImage
                  src={PROFILE.headshot}
                  alt="Portrait headshot of Arjun PV"
                  fallbackLabel={PROFILE.name}
                  fallbackVariant="avatar"
                  width={256}
                  height={256}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 text-center">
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
          </motion.div>
        </div>

        {/* Full-Width Key Metrics Row (separated stats, honest labels) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10 md:grid-cols-4 md:divide-x md:divide-y-0"
        >
          {PROFILE.metrics.map((m) => (
            <div key={m.label} className="px-4 py-5 first:pl-0 md:px-6 md:py-6">
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums dark:text-white md:text-3xl">
                {m.value}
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
