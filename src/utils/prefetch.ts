import previewManifest from '../data/previewManifest.json';

const PREVIEW_MAP = previewManifest as Record<string, string[]>;
const prefetchedUrls = new Set<string>();

/**
 * Returns high-res in-app WebP preview page URLs for any credential asset.
 * For PDFs, resolves to pre-rendered WebP pages generated at build prep time.
 * For WebP/image assets, returns the image URL directly.
 */
export function getPreviewPages(src: string): string[] {
  const mapped = PREVIEW_MAP[src];
  if (mapped && mapped.length > 0) return mapped;
  return [src];
}

/**
 * Returns the primary thumbnail WebP URL for cards and carousels.
 */
export function getPrimaryPreview(src: string): string {
  return getPreviewPages(src)[0] ?? src;
}

/**
 * Deduplicated image prefetcher safe to call on pointerenter / focus.
 * Warms the browser HTTP cache without blocking UI threads.
 */
export function prefetchImageUrl(url: string): void {
  if (typeof window === 'undefined' || !url || prefetchedUrls.has(url)) return;
  prefetchedUrls.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
}

/**
 * Prefetches all preview pages associated with a credential source path.
 */
export function prefetchDocumentPreview(src: string): void {
  if (!src) return;
  for (const pageUrl of getPreviewPages(src)) {
    prefetchImageUrl(pageUrl);
  }
}

/**
 * Preloads a small batch of visible thumbnails during browser idle time.
 */
export function prefetchVisibleBatch(sources: string[]): void {
  if (typeof window === 'undefined' || sources.length === 0) return;
  const run = () => {
    for (const src of sources) {
      prefetchDocumentPreview(src);
    }
  };
  const ric = (window as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
    .requestIdleCallback;
  if (typeof ric === 'function') {
    ric(run, { timeout: 1500 });
  } else {
    window.setTimeout(run, 250);
  }
}
