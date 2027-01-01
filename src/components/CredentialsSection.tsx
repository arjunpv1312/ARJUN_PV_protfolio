import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BadgeCheck, BookOpen, Eye, FileText, Search } from 'lucide-react';
import {
  CREDENTIAL_FILTERS,
  CREDENTIALS,
  type CredentialCategory,
  type ProofDocument,
} from '../data/portfolio';
import type { ActiveDocument } from './DocumentModal';
import { SafeImage } from './SafeImage';

interface CredentialsSectionProps {
  onOpenCollection: (docs: ActiveDocument[], index: number) => void;
}

const ISSUER_SHORT_LABELS: Record<string, string> = {
  ai: 'AI & ML',
  data: 'Cloud & Data',
  internships: 'Experience Proof',
  competitions: 'Competition / Quiz',
};

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  onOpenCollection,
}) => {
  const [activeCategory, setActiveCategory] = useState<CredentialCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREDENTIALS.filter((item) => {
      const matchCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        (item.credentialId && item.credentialId.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [activeCategory, query]);

  const verifiedItems = useMemo(
    () => filtered.filter((c) => c.tier === 'verified'),
    [filtered]
  );

  const courseItems = useMemo(
    () => filtered.filter((c) => c.tier === 'course'),
    [filtered]
  );

  const orderedDocs: ProofDocument[] = useMemo(
    () => [...verifiedItems, ...courseItems],
    [verifiedItems, courseItems]
  );

  const activeDocs: ActiveDocument[] = useMemo(
    () =>
      orderedDocs.map((c) => ({
        title: c.title,
        issuer: c.issuer,
        date: c.date,
        type: c.type,
        src: c.src,
        credentialId: c.credentialId,
      })),
    [orderedDocs]
  );

  const indexById = useMemo(
    () => new Map(orderedDocs.map((c, idx) => [c.id, idx])),
    [orderedDocs]
  );

  const renderCard = (cred: ProofDocument) => {
    const docIdx = indexById.get(cred.id) ?? 0;
    return (
      <article
        key={cred.id}
        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-sky-500/60 dark:border-white/10 dark:bg-[#0C1018] dark:hover:border-sky-400/50"
      >
        <button
          type="button"
          onClick={() => onOpenCollection(activeDocs, docIdx)}
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100 text-left dark:border-white/10 dark:bg-[#050508]"
          aria-label={`Open ${cred.title}`}
        >
          {cred.type === 'image' ? (
            <SafeImage
              src={cred.src}
              alt={cred.title}
              fallbackLabel={cred.title}
              fallbackSublabel={ISSUER_SHORT_LABELS[cred.category]}
              fallbackVariant="card"
              loading="lazy"
              decoding="async"
              width={480}
              height={300}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-slate-50 p-5 dark:bg-[#0A0F19]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-sky-700 dark:text-sky-400">
                  {ISSUER_SHORT_LABELS[cred.category]}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-slate-600 dark:text-slate-400">
                  <FileText className="h-3.5 w-3.5" />
                  PDF
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {cred.issuer}
                </p>
                <p className="mt-1 line-clamp-2 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                  {cred.title}
                </p>
              </div>
            </div>
          )}
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            <span className="truncate">{cred.date}</span>
            {cred.credentialId && (
              <span className="shrink-0 truncate">ID: {cred.credentialId}</span>
            )}
          </div>

          <h4 className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-white">
            {cred.title}
          </h4>
          <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-400">
            {cred.issuer}
          </p>
          <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {cred.summary}
          </p>

          <button
            type="button"
            onClick={() => onOpenCollection(activeDocs, docIdx)}
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-600 hover:bg-sky-50 hover:text-sky-800 dark:border-white/15 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:bg-sky-500/10 dark:hover:text-sky-300"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Certificate</span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      id="credentials"
      className="border-b border-slate-200/80 bg-white/60 py-20 dark:border-white/10 dark:bg-[#080B12] md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              Credentials &amp; Learning Archive
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
              Verified credentials separated from course completions
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              No offer letters, signed contracts, or personal phone records are stored here — only completion certificates, assessments, LORs, and event participation proofs.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search issuer, title, or ID..."
              aria-label="Search credentials"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-sky-600 dark:border-white/10 dark:bg-[#0C1018] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-sky-400"
            />
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 dark:border-white/10"
          role="tablist"
          aria-label="Filter credentials by category"
        >
          {CREDENTIAL_FILTERS.map((filter) => {
            const count =
              filter.id === 'all'
                ? CREDENTIALS.length
                : CREDENTIALS.filter((c) => c.category === filter.id).length;
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                {filter.label}{' '}
                <span className="ml-1 font-mono opacity-80 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {orderedDocs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 py-14 text-center text-sm text-slate-600 dark:border-white/15 dark:text-slate-400">
            No matching credentials found for &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="space-y-14">
            {/* Subsection 1: Verified Certifications & Official Proof */}
            {verifiedItems.length > 0 && (
              <div>
                <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-slate-200/80 pb-3 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="h-5 w-5 text-sky-700 dark:text-sky-400" />
                    <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      Verified Certifications &amp; Official Proof
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                    {verifiedItems.length} items
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {verifiedItems.map(renderCard)}
                </div>
              </div>
            )}

            {/* Subsection 2: Course Completions, Workshops & Participation */}
            {courseItems.length > 0 && (
              <div>
                <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-slate-200/80 pb-3 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                    <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      Course Completions, Workshops &amp; Participation
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                    {courseItems.length} items
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {courseItems.map(renderCard)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
