import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github, Layers } from 'lucide-react';
import { AI_PIPELINES } from '../data/pipelines';
import { SpotlightCard } from './SpotlightCard';

export const ArchitecturePipelineSection: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(AI_PIPELINES[0].id);
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);

  const activePipeline = useMemo(
    () => AI_PIPELINES.find((p) => p.id === selectedProjectId) ?? AI_PIPELINES[0],
    [selectedProjectId]
  );

  const activeStage =
    activePipeline.stages[selectedStageIndex] ?? activePipeline.stages[0];

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setSelectedStageIndex(0);
  };

  return (
    <section
      id="pipeline"
      className="border-b border-slate-200/80 py-20 dark:border-white/10 md:py-24"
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
              AI Engineering Blueprint
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
              How my shipped AI systems work end to end
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Switch between real builds and click any stage to inspect prompt orchestration, fallback logic, async queues, and deployment choices.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
            <Layers className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <span>5 verified production flows</span>
          </div>
        </motion.div>

        {/* Project Selector Tabs (interactive segmented control) */}
        <div
          role="tablist"
          aria-label="Select AI system architecture"
          className="mb-8 flex flex-wrap gap-1.5 border-b border-slate-200 pb-4 dark:border-white/10"
        >
          {AI_PIPELINES.map((pipeline) => {
            const isActive = pipeline.id === activePipeline.id;
            return (
              <button
                key={pipeline.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectProject(pipeline.id)}
                className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'text-white dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/6 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pipeline-project-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-slate-900 dark:bg-sky-500"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{pipeline.name}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage Flow Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePipeline.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  {activePipeline.name}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {activePipeline.tagline}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold">
                {activePipeline.liveUrl && (
                  <a
                    href={activePipeline.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 transition hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={activePipeline.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              {activePipeline.stages.map((stage, idx) => {
                const isSelected = idx === selectedStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageIndex(idx)}
                    aria-pressed={isSelected}
                    className="group text-left"
                  >
                    <SpotlightCard
                      maxTilt={2.5}
                      className={`h-full rounded-xl border p-4 transition ${
                        isSelected
                          ? 'border-sky-600 bg-sky-50/70 shadow-sm dark:border-sky-400 dark:bg-sky-500/10'
                          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-[#0C1018] dark:hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${
                            isSelected
                              ? 'text-sky-700 dark:text-sky-400'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {stage.step}
                        </span>
                        {idx < activePipeline.stages.length - 1 && (
                          <ArrowRight
                            className={`hidden h-3.5 w-3.5 transition-transform md:block ${
                              isSelected
                                ? 'translate-x-0.5 text-sky-700 dark:text-sky-400'
                                : 'text-slate-400 group-hover:translate-x-0.5 dark:text-slate-500'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-2 font-display text-sm font-bold text-slate-950 dark:text-white">
                        {stage.label}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                        {stage.tech}
                      </p>
                    </SpotlightCard>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Engineering Readout */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0C1018] md:grid-cols-12 md:p-7"
              >
                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] font-medium text-sky-700 dark:text-sky-400">
                    Stage {activeStage.step} · {activeStage.tech}
                  </p>
                  <h4 className="mt-1.5 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {activeStage.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeStage.summary}
                  </p>
                </div>
                <div className="flex flex-col justify-between border-t border-slate-200/80 pt-4 dark:border-white/10 md:col-span-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <div>
                    <p className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Engineering Decisions
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeStage.decisions.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {activePipeline.stackSummary}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
