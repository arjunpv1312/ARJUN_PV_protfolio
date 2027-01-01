import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react';
import type { DocType } from '../data/portfolio';
import { SafeImage } from './SafeImage';

export interface ActiveDocument {
  title: string;
  issuer: string;
  date: string;
  type: DocType;
  src: string;
  credentialId?: string;
}

interface DocumentModalProps {
  items: ActiveDocument[];
  currentIndex: number | null;
  onNavigate: (nextIndex: number) => void;
  onClose: () => void;
}

export const DocumentModal: React.FC<DocumentModalProps> = ({
  items,
  currentIndex,
  onNavigate,
  onClose,
}) => {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const doc = isOpen ? items[currentIndex] : null;
  const hasMultiple = items.length > 1;
  const [pdfFailed, setPdfFailed] = useState(false);

  useEffect(() => {
    setPdfFailed(false);
  }, [doc?.src]);

  const goPrev = () => {
    if (currentIndex === null || !hasMultiple) return;
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (currentIndex === null || !hasMultiple) return;
    onNavigate((currentIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple && currentIndex !== null) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight' && hasMultiple && currentIndex !== null) {
        onNavigate((currentIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, hasMultiple, currentIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {doc && currentIndex !== null && (
        <motion.div
          key="doc-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
        >
          <motion.div
            key="doc-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0C1018]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-white/10 md:px-6">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <h3
                    id="doc-modal-title"
                    className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-white"
                  >
                    {doc.title}
                  </h3>
                  {hasMultiple && (
                    <span className="shrink-0 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {currentIndex + 1} / {items.length}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {doc.issuer} · {doc.date}
                  {doc.credentialId ? ` · ID: ${doc.credentialId}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {hasMultiple && (
                  <div className="mr-1 flex items-center gap-1 border-r border-slate-200 pr-2 dark:border-white/10">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous document"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next document"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <a
                  href={doc.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open</span>
                </a>
                <a
                  href={doc.src}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close document viewer"
                  className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="relative flex min-h-[55vh] flex-1 items-center justify-center overflow-auto bg-slate-100 p-3 dark:bg-[#050508] md:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={doc.src}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18 }}
                  className="flex h-full w-full flex-col items-center justify-center"
                >
                  {doc.type === 'image' ? (
                    <SafeImage
                      src={doc.src}
                      alt={doc.title}
                      fallbackLabel={doc.title}
                      fallbackVariant="viewer"
                      className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
                    />
                  ) : pdfFailed ? (
                    <div className="flex min-h-[280px] w-full max-w-lg flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-10 text-center dark:border-white/10 dark:bg-[#0C1018]">
                      <FileText
                        className="mb-3 h-7 w-7 text-sky-700 dark:text-sky-400"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Embedded PDF preview unavailable
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        Your browser blocked the inline PDF frame for &ldquo;{doc.title}&rdquo;. Open or download the verified file directly below.
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={doc.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open PDF</span>
                        </a>
                        <a
                          href={doc.src}
                          download
                          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-[70vh] w-full flex-col">
                      <iframe
                        src={`${doc.src}#view=FitH`}
                        title={doc.title}
                        onError={() => setPdfFailed(true)}
                        className="h-full w-full flex-1 rounded-lg border border-slate-200 bg-white dark:border-white/10"
                      />
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <FileText className="h-3.5 w-3.5 shrink-0" />
                          If the embedded PDF preview is blocked by your browser,{' '}
                          <a
                            href={doc.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-sky-700 underline underline-offset-2 hover:text-sky-800 dark:text-sky-400"
                          >
                            open it directly
                          </a>
                          .
                        </span>
                        <span className="font-mono uppercase">{doc.type}</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
