import React, { useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Eye, FileText } from 'lucide-react';
import { CREDENTIALS, FEATURED_CREDENTIAL_IDS } from '../data/portfolio';
import type { ActiveDocument } from './DocumentModal';
import { SafeImage } from './SafeImage';

interface FeaturedCarouselProps {
  onOpenCollection: (docs: ActiveDocument[], index: number) => void;
}

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({
  onOpenCollection,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const featuredDocs = useMemo(() => {
    const byId = new Map(CREDENTIALS.map((c) => [c.id, c]));
    return FEATURED_CREDENTIAL_IDS.map((id) => byId.get(id)).filter(
      (item): item is NonNullable<typeof item> => Boolean(item)
    );
  }, []);

  const activeList: ActiveDocument[] = useMemo(
    () =>
      featuredDocs.map((c) => ({
        title: c.title,
        issuer: c.issuer,
        date: c.date,
        type: c.type,
        src: c.src,
        credentialId: c.credentialId,
      })),
    [featuredDocs]
  );

  const scrollByCard = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label="Featured credentials"
      className="border-b border-slate-200/80 bg-white/60 py-14 dark:border-white/10 dark:bg-[#080B12]"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              Verified Highlights
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Featured certificates &amp; proof
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#credentials"
              className="mr-2 hidden text-xs font-semibold text-slate-600 transition hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-400 sm:inline"
            >
              View all {CREDENTIALS.length}
            </a>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll featured certificates left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-sky-500 hover:text-sky-700 dark:border-white/10 dark:bg-[#0C1018] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll featured certificates right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-sky-500 hover:text-sky-700 dark:border-white/10 dark:bg-[#0C1018] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]"
        >
          {featuredDocs.map((cred, index) => (
            <motion.button
              key={cred.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
              onClick={() => onOpenCollection(activeList, index)}
              className="group flex w-[270px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition hover:-translate-y-0.5 hover:border-sky-500/60 dark:border-white/10 dark:bg-[#0C1018] dark:hover:border-sky-400/50 sm:w-[300px]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-white/10 dark:bg-[#050508]">
                {cred.type === 'image' ? (
                  <SafeImage
                    src={cred.src}
                    alt={cred.title}
                    fallbackLabel={cred.title}
                    fallbackSublabel={cred.issuer}
                    fallbackVariant="card"
                    loading="lazy"
                    decoding="async"
                    width={300}
                    height={188}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-slate-50 p-4 dark:bg-[#0A0F19]">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <span className="text-sky-700 dark:text-sky-400">Verified PDF</span>
                      <FileText className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {cred.issuer}
                      </p>
                      <p className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {cred.title}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    {cred.date}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs font-bold text-slate-900 dark:text-white">
                    {cred.title}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-sky-700 dark:text-sky-400">
                    {cred.issuer}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 transition group-hover:text-sky-700 dark:text-slate-300 dark:group-hover:text-sky-400">
                  <Eye className="h-3 w-3" />
                  <span>Preview</span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
