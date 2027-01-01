import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { DocType } from '../data/portfolio';
import { getPreviewPages, prefetchDocumentPreview } from '../utils/prefetch';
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

const ZOOM_LEVELS = [1, 1.75, 2.5];

export const DocumentModal: React.FC<DocumentModalProps> = ({
  items,
  currentIndex,
  onNavigate,
  onClose,
}) => {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const doc = isOpen ? items[currentIndex] : null;
  const hasMultiple = items.length > 1;
  const previewPages = doc ? getPreviewPages(doc.src) : [];
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [imgLoaded, setImgLoaded] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const zoomScale = ZOOM_LEVELS[zoomIndex] ?? 1;
  const activePreviewUrl = previewPages[pageIndex] ?? previewPages[0] ?? doc?.src ?? '';

  // Capture trigger element to restore focus cleanly on close
  useEffect(() => {
    if (isOpen && document.activeElement instanceof HTMLElement) {
      openerRef.current = document.activeElement;
    }
    return () => {
      if (isOpen && openerRef.current && document.body.contains(openerRef.current)) {
        openerRef.current.focus();
      }
    };
  }, [isOpen]);

  // Reset viewer state on document change & prefetch adjacent certificates
  useEffect(() => {
    setPageIndex(0);
    setZoomIndex(0);
    setPan({ x: 0, y: 0 });
    setImgLoaded(false);
    if (!isOpen || currentIndex === null || !hasMultiple) return;
    const prevDoc = items[(currentIndex - 1 + items.length) % items.length];
    const nextDoc = items[(currentIndex + 1) % items.length];
    if (prevDoc) prefetchDocumentPreview(prevDoc.src);
    if (nextDoc) prefetchDocumentPreview(nextDoc.src);
  }, [doc?.src, isOpen, currentIndex, hasMultiple, items]);

  useEffect(() => {
    setImgLoaded(false);
    setZoomIndex(0);
    setPan({ x: 0, y: 0 });
  }, [activePreviewUrl]);

  const goPrev = () => {
    if (currentIndex === null || !hasMultiple) return;
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (currentIndex === null || !hasMultiple) return;
    onNavigate((currentIndex + 1) % items.length);
  };

  const zoomIn = () => {
    setZoomIndex((prev) => Math.min(prev + 1, ZOOM_LEVELS.length - 1));
  };

  const zoomOut = () => {
    setZoomIndex((prev) => {
      const next = Math.max(prev - 1, 0);
      if (next === 0) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const resetZoom = () => {
    setZoomIndex(0);
    setPan({ x: 0, y: 0 });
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
      if (e.key === '+' || e.key === '=') zoomIn();
      if (e.key === '-') zoomOut();
      if (e.key === '0') resetZoom();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, hasMultiple, currentIndex, items.length, onClose, onNavigate]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomScale <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPan({ x: dragRef.current.originX + dx, y: dragRef.current.originY + dy });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <AnimatePresence>
      {doc && currentIndex !== null && (
        <motion.div
          key="doc-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-drawer-title"
        >
          <motion.aside
            key="doc-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36, mass: 0.9 }}
            className="flex h-full w-full max-w-4xl flex-col overflow-hidden border-l border-slate-200 bg-white shadow-2xl dark:border-white/12 dark:bg-[#0C1018]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-white/10 md:px-6">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    {doc.type === 'pdf' ? 'Certificate (In-App Preview)' : 'Certificate Image'}
                  </span>
                  {hasMultiple && (
                    <span className="tabular-nums">
                      · {currentIndex + 1} / {items.length}
                    </span>
                  )}
                </div>
                <h3
                  id="doc-drawer-title"
                  className="mt-1 truncate text-lg font-bold tracking-tight text-slate-950 dark:text-white md:text-xl"
                >
                  {doc.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {doc.issuer} · {doc.date}
                  {doc.credentialId ? ` · ID: ${doc.credentialId}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {hasMultiple && (
                  <div className="mr-1 flex items-center gap-1 border-r border-slate-200 pr-2 dark:border-white/10">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous certificate"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/12 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next certificate"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/12 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <a
                  href={doc.src}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{doc.type === 'pdf' ? 'Download PDF' : 'Download'}</span>
                </a>
                <a
                  href={doc.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open original file in new tab"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/12 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate drawer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Interactive Preview Canvas (Zoom / Pan / Multi-page WebP) */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative flex flex-1 items-center justify-center overflow-hidden bg-slate-100 p-4 dark:bg-[#050508] md:p-6 ${
                zoomScale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
              }`}
            >
              {!imgLoaded && (
                <div
                  aria-hidden="true"
                  className="shimmer-surface absolute inset-6 rounded-xl border border-slate-200/80 dark:border-white/10"
                />
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreviewUrl}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.18 }}
                  className="relative flex max-h-full max-w-full items-center justify-center"
                >
                  <div
                    style={{
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomScale})`,
                      transition: dragRef.current ? 'none' : 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    className="origin-center will-change-transform"
                  >
                    <SafeImage
                      src={activePreviewUrl}
                      alt={doc.title}
                      fallbackLabel={doc.title}
                      fallbackVariant="viewer"
                      draggable={false}
                      onLoad={() => setImgLoaded(true)}
                      className="max-h-[calc(100vh-190px)] w-auto max-w-full rounded-lg bg-white object-contain shadow-lg"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3 text-xs dark:border-white/10 dark:bg-[#0A0F19] md:px-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoomIndex === 0}
                  aria-label="Zoom out"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-600 disabled:opacity-40 dark:border-white/12 dark:text-slate-200"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-[11px] font-semibold text-slate-700 tabular-nums dark:text-slate-200">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoomIndex === ZOOM_LEVELS.length - 1}
                  aria-label="Zoom in"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-sky-600 disabled:opacity-40 dark:border-white/12 dark:text-slate-200"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                {zoomScale > 1 && (
                  <button
                    type="button"
                    onClick={resetZoom}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {previewPages.length > 1 ? (
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                    disabled={pageIndex === 0}
                    className="rounded border border-slate-200 px-2 py-1 disabled:opacity-40 dark:border-white/12"
                  >
                    Prev Page
                  </button>
                  <span className="tabular-nums text-slate-600 dark:text-slate-300">
                    Page {pageIndex + 1} / {previewPages.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPageIndex((p) => Math.min(previewPages.length - 1, p + 1))
                    }
                    disabled={pageIndex === previewPages.length - 1}
                    className="rounded border border-slate-200 px-2 py-1 disabled:opacity-40 dark:border-white/12"
                  >
                    Next Page
                  </button>
                </div>
              ) : (
                <p className="hidden text-[11px] text-slate-500 dark:text-slate-400 sm:block">
                  Use ← / → arrows to switch · + / − to zoom · Drag when zoomed · Esc to close
                </p>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
