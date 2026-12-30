import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export const AboutSection: React.FC = () => {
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
            Executive Summary
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
            Shipping practical AI from prototype to production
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

        {/* Skills Matrix + Education Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Technical Expertise */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              Technical Expertise
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Tools and frameworks used across shipped internships and projects.
            </p>

            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
              {PROFILE.skills.map((group) => (
                <div key={group.category} className="py-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {group.category}
                    </h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {group.detail}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {group.items}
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

            <div className="mt-6 space-y-5">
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
