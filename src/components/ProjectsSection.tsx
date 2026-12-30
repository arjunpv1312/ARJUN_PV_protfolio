import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, Github } from 'lucide-react';
import { AWARDS, PROJECTS } from '../data/portfolio';

export const ProjectsSection: React.FC = () => {
  const featured = PROJECTS.filter((p) => p.featured);
  const additional = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-20 dark:border-white/10 md:py-24"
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
              Selected Engineering Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
              Case studies with problem, solution, and impact
            </h2>
          </div>
          <a
            href="https://github.com/arjunpv1312"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
          >
            <Github className="h-4 w-4" />
            <span>View all on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        {/* Featured AI/ML Projects */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-sky-500/60 dark:border-white/10 dark:bg-[#0C1018] dark:hover:border-sky-400/50"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-sky-700 dark:text-sky-400">
                    {project.subtitle}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {project.year}
                </span>
              </div>

              {project.award && (
                <p className="mt-3 flex items-center gap-1.5 font-serif text-xs italic text-amber-700 dark:text-amber-300">
                  <Award className="h-3.5 w-3.5 shrink-0 not-italic" />
                  <span>{project.award}</span>
                </p>
              )}

              {/* Metrics strip */}
              <div className="mt-4 grid grid-cols-2 divide-x divide-slate-200 border-y border-slate-100 py-3 dark:divide-white/10 dark:border-white/10">
                {project.metrics.map((m) => (
                  <div key={m.label} className="px-3 first:pl-0">
                    <p className="font-mono text-lg font-semibold text-slate-950 tabular-nums dark:text-white">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem / Solution / Impact bullets */}
              <ul className="mt-4 flex-1 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <li>
                  <strong className="text-slate-900 dark:text-white">Problem: </strong>
                  {project.problem}
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Solution: </strong>
                  {project.solution}
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Impact: </strong>
                  {project.impact}
                </li>
              </ul>

              <p className="mt-5 font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {project.stack}
              </p>

              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 transition hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Additional Builds */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {additional.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-[#080B12]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-slate-500">{project.year}</span>
              </div>
              <p className="mt-0.5 text-xs text-sky-700 dark:text-sky-400">
                {project.subtitle}
              </p>
              <ul className="mt-3 flex-1 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Problem: </strong>
                  {project.problem}
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Solution: </strong>
                  {project.solution}
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Impact: </strong>
                  {project.impact}
                </li>
              </ul>
              <p className="mt-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {project.stack}
              </p>
              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-3 flex gap-4 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 dark:text-sky-400"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      <Github className="h-3 w-3" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Recognition & Honors strip */}
        <div id="recognition" className="mt-16 border-t border-slate-200 pt-14 dark:border-white/10">
          <div className="mb-8 flex flex-col gap-1">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              Recognition
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              National milestones &amp; awards
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {AWARDS.map((award) => (
              <div
                key={award.title}
                className="flex items-start gap-4 border-b border-slate-200/80 pb-5 dark:border-white/10"
              >
                <span className="shrink-0 font-mono text-lg font-semibold text-sky-700 tabular-nums dark:text-sky-400">
                  {award.rank}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {award.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {award.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
