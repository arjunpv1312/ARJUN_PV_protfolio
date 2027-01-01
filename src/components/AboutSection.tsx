import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import {
  PROFICIENCY_SKILLS,
  PROFILE,
  type SkillLevel,
} from '../data/portfolio';
import { AnimatedCounter } from './AnimatedCounter';

type SkillFilter = 'All' | SkillLevel;
const LEVEL_FILTERS: SkillFilter[] = ['All', 'Advanced', 'Intermediate', 'Hands-On'];

export const AboutSection: React.FC = () => {
  const [levelFilter, setLevelFilter] = useState<SkillFilter>('All');

  const filteredSkills = useMemo(
    () =>
      levelFilter === 'All'
        ? PROFICIENCY_SKILLS
        : PROFICIENCY_SKILLS.filter((s) => s.level === levelFilter),
    [levelFilter]
  );

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 py-20 dark:border-white/10 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-3xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
            About
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
            Engineering LLM, agent &amp; AI web systems for real users
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.elevatorPitch}
          </p>
        </motion.div>

        {/* Quick Facts Row */}
        <div className="mb-14 grid grid-cols-2 gap-4 border-y border-slate-200 py-6 dark:border-white/10 md:grid-cols-4 md:gap-8">
          {PROFILE.quickFacts.map((fact) => (
            <div key={fact.label}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {fact.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white md:text-base">
                {fact.value}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Value Propositions */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROFILE.valueProps.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="border-t border-slate-200 pt-5 dark:border-white/10"
            >
              <span className="font-mono text-xs text-sky-700 dark:text-sky-400">
                0{index + 1}
              </span>
              <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {prop.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {prop.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Skills Matrix by Proficiency + Education Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Skills Matrix by Proficiency
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Filter technologies used across shipped internships and projects.
                </p>
              </div>
              <div
                className="flex flex-wrap gap-1"
                role="tablist"
                aria-label="Filter skills by proficiency"
              >
                {LEVEL_FILTERS.map((level) => {
                  const isActive = levelFilter === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setLevelFilter(level)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-y border-slate-200 py-5 dark:border-white/10 sm:grid-cols-2">
              {filteredSkills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      {skill.level} · <AnimatedCounter value={`${skill.percent}%`} durationMs={750} />
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.percent / 100 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full origin-left rounded-full bg-sky-600 will-change-transform dark:bg-sky-400"
                    />
                  </div>
                  <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                    {skill.category} · {skill.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              <GraduationCap className="h-5 w-5 text-sky-700 dark:text-sky-400" />
              <span>Education</span>
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Academic foundation in AI, mathematics, and science.
            </p>

            <div className="mt-6 space-y-4">
              {PROFILE.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0C1018]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-sky-700 dark:text-sky-400">
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-white">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
