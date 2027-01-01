import React from 'react';
import { motion } from 'motion/react';
import { FileCheck2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { prefetchDocumentPreview } from '../utils/prefetch';
import type { ActiveDocument } from './DocumentModal';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceSectionProps {
  onOpenCollection: (docs: ActiveDocument[], index: number) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onOpenCollection,
}) => {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-white/60 py-20 dark:border-white/10 dark:bg-[#080B12] md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
            Experience &amp; Leadership
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
            Internships, campus roles &amp; completion proof
          </h2>
        </motion.div>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => {
            const proofDocs: ActiveDocument[] = exp.proofs.map((p) => ({
              title: p.title,
              issuer: p.issuer,
              date: p.date,
              type: p.type,
              src: p.src,
              credentialId: p.credentialId,
            }));

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <SpotlightCard
                  maxTilt={1.5}
                  className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-sky-500/40 dark:border-white/10 dark:bg-[#0C1018] dark:hover:border-sky-400/35 md:p-8"
                >
                <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 dark:border-white/10 md:flex-row md:items-baseline">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-sky-700 dark:text-sky-400">
                      {exp.organization} · {exp.mode}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {exp.stack}
                  </p>

                  {exp.proofs.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.proofs.map((proof, pIdx) => (
                        <button
                          key={proof.src}
                          type="button"
                          onPointerEnter={() => prefetchDocumentPreview(proof.src)}
                          onFocus={() => prefetchDocumentPreview(proof.src)}
                          onClick={() => onOpenCollection(proofDocs, pIdx)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                        >
                          <FileCheck2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                          <span>{proof.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
