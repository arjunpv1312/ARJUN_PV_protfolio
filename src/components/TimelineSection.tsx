import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FileCheck2 } from 'lucide-react';
import {
  CREDENTIALS,
  TIMELINE_EVENTS,
  type TimelineKind,
} from '../data/portfolio';
import { prefetchDocumentPreview } from '../utils/prefetch';
import type { ActiveDocument } from './DocumentModal';

interface TimelineSectionProps {
  onOpenCollection: (docs: ActiveDocument[], index: number) => void;
}

const TIMELINE_FILTERS: { id: TimelineKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'milestone', label: 'Milestones' },
  { id: 'education', label: 'Education' },
];

const KIND_LABELS: Record<Exclude<TimelineKind, 'all'>, string> = {
  experience: 'Experience & Role',
  milestone: 'Award / Certification',
  education: 'Education',
};

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  onOpenCollection,
}) => {
  const [filter, setFilter] = useState<TimelineKind>('all');

  const events = useMemo(
    () =>
      filter === 'all'
        ? TIMELINE_EVENTS
        : TIMELINE_EVENTS.filter((e) => e.kind === filter),
    [filter]
  );

  const openProofById = (proofId: string) => {
    const idx = CREDENTIALS.findIndex((c) => c.id === proofId);
    if (idx === -1) return;
    const allDocs: ActiveDocument[] = CREDENTIALS.map((c) => ({
      title: c.title,
      issuer: c.issuer,
      date: c.date,
      type: c.type,
      src: c.src,
      credentialId: c.credentialId,
    }));
    onOpenCollection(allDocs, idx);
  };

  return (
    <section
      id="timeline"
      className="border-b border-slate-200/80 py-20 dark:border-white/10 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              Journey
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
              Career &amp; academic timeline
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter timeline"
          >
            {TIMELINE_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <ol className="relative space-y-6 border-l border-slate-200 pl-6 dark:border-white/15 md:pl-8">
          {events.map((event, idx) => (
            <motion.li
              key={event.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="relative"
            >
              <span
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-sky-600 dark:border-[#050508] dark:bg-sky-400 md:-left-[37px]"
                aria-hidden="true"
              />
              <div className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200/90 bg-white p-5 transition hover:border-slate-300 dark:border-white/10 dark:bg-[#0C1018] dark:hover:border-white/20 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
                    <span className="font-semibold text-sky-700 dark:text-sky-400">
                      {event.date}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {KIND_LABELS[event.kind]}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                    {event.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {event.subtitle}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {event.detail}
                  </p>
                </div>

                {event.proofId && (
                  <button
                    type="button"
                    onPointerEnter={() => {
                      const cred = CREDENTIALS.find((c) => c.id === event.proofId);
                      if (cred) prefetchDocumentPreview(cred.src);
                    }}
                    onFocus={() => {
                      const cred = CREDENTIALS.find((c) => c.id === event.proofId);
                      if (cred) prefetchDocumentPreview(cred.src);
                    }}
                    onClick={() => openProofById(event.proofId!)}
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                  >
                    <FileCheck2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    <span>View Proof</span>
                  </button>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};
