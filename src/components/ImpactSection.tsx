import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Eye, Github, Leaf, Users } from 'lucide-react';
import { CREDENTIALS, IMPACT_INITIATIVES } from '../data/portfolio';
import { prefetchDocumentPreview } from '../utils/prefetch';
import type { ActiveDocument } from './DocumentModal';
import { SpotlightCard } from './SpotlightCard';

interface ImpactSectionProps {
  onOpenCollection: (docs: ActiveDocument[], index: number) => void;
}

export const ImpactSection: React.FC<ImpactSectionProps> = ({
  onOpenCollection,
}) => {
  const credentialById = useMemo(
    () => new Map(CREDENTIALS.map((c) => [c.id, c])),
    []
  );

  const openProof = (proofId: string) => {
    const cred = credentialById.get(proofId);
    if (!cred) return;
    onOpenCollection(
      [
        {
          title: cred.title,
          issuer: cred.issuer,
          date: cred.date,
          type: cred.type,
          src: cred.src,
          credentialId: cred.credentialId,
        },
      ],
      0
    );
  };

  return (
    <section
      id="impact"
      className="border-b border-slate-200/80 bg-white/55 py-20 dark:border-white/10 dark:bg-[#080B12] md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              NGO &amp; Social Impact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
              Technology built for farmers, communities &amp; sustainability
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Documented non-profit collaborations, climate-awareness builds, and campus peer-mentoring initiatives backed by public code or completion proof.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Leaf className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              Climate &amp; Agri-Tech
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Users className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              CSR-1 &amp; Peer Mentoring
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {IMPACT_INITIATIVES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.24) }}
              className={idx === 0 ? 'lg:col-span-2' : ''}
            >
              <SpotlightCard
                maxTilt={2.5}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 hover:border-sky-500/60 dark:border-white/10 dark:bg-[#0C1018] dark:hover:border-sky-400/50"
              >
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-white/10">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-sky-700 dark:text-sky-400">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {item.organization}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums dark:text-white">
                    {item.metric}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {item.metricLabel}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {item.summary}
              </p>
              <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <strong className="text-slate-800 dark:text-slate-200">Outcome: </strong>
                {item.outcome}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs font-semibold dark:border-white/10">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 transition hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                  >
                    <span>Live App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source</span>
                  </a>
                )}
                {item.proofId && credentialById.has(item.proofId) && (
                  <button
                    type="button"
                    onPointerEnter={() => {
                      const cred = credentialById.get(item.proofId!);
                      if (cred) prefetchDocumentPreview(cred.src);
                    }}
                    onFocus={() => {
                      const cred = credentialById.get(item.proofId!);
                      if (cred) prefetchDocumentPreview(cred.src);
                    }}
                    onClick={() => openProof(item.proofId!)}
                    className="inline-flex items-center gap-1 text-slate-700 transition hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-400"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Proof</span>
                  </button>
                )}
              </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
