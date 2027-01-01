import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'onError'> {
  fallbackLabel: string;
  fallbackSublabel?: string;
  fallbackVariant?: 'avatar' | 'card' | 'viewer';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackLabel,
  fallbackSublabel,
  fallbackVariant = 'card',
  className = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    if (fallbackVariant === 'avatar') {
      const initials = fallbackLabel
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full items-center justify-center bg-slate-100 text-slate-700 dark:bg-[#111827] dark:text-sky-300 ${className}`}
        >
          <span className="font-display text-4xl font-bold tracking-tight">
            {initials || 'AP'}
          </span>
        </div>
      );
    }

    if (fallbackVariant === 'viewer') {
      return (
        <div
          role="img"
          aria-label={alt}
          className="flex min-h-[260px] w-full max-w-md flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-10 text-center dark:border-white/10 dark:bg-[#0C1018]"
        >
          <ImageOff
            className="mb-3 h-6 w-6 text-slate-500 dark:text-slate-400"
            aria-hidden="true"
          />
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Preview image unavailable
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {fallbackLabel}
          </p>
          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
            Use Open or Download above to view the original file directly.
          </p>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col justify-between bg-slate-100 p-4 text-left dark:bg-[#0A0F19]"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-sky-700 dark:text-sky-400">
            {fallbackSublabel || 'Certificate'}
          </span>
          <ImageOff className="h-3.5 w-3.5" aria-hidden="true" />
        </div>
        <p className="line-clamp-2 font-display text-sm font-bold leading-snug text-slate-900 dark:text-white">
          {fallbackLabel}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy={rest.referrerPolicy ?? 'no-referrer'}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
