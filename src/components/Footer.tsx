import React from 'react';
import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { PWAInstallButton } from './PWAInstallButton';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-white/10 dark:bg-[#080B12]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8">
        <div className="text-center md:text-left">
          <p className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            &copy; {year} {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-600 dark:text-slate-400">
          <PWAInstallButton />
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition hover:text-slate-950 dark:hover:text-white"
          >
            <Github className="h-4.5 w-4.5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition hover:text-slate-950 dark:hover:text-white"
          >
            <Linkedin className="h-4.5 w-4.5" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="transition hover:text-slate-950 dark:hover:text-white"
          >
            <Mail className="h-4.5 w-4.5" />
          </a>
          <a
            href="/resume.html"
            aria-label="Printable Resume"
            className="transition hover:text-slate-950 dark:hover:text-white"
          >
            <FileText className="h-4.5 w-4.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
