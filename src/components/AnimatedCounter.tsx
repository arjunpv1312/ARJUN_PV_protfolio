import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  className?: string;
  durationMs?: number;
}

/**
 * Scroll-driven numeric roll-up counter preserving exact prefixes, suffixes,
 * commas, and decimals (e.g. "#57", "1st / 23", "40,000+", "94.2%").
 * Falls back immediately to the final value under prefers-reduced-motion.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  className = '',
  durationMs = 950,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const hasRunRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasRunRef.current) return;

    const match = value.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(value);
      hasRunRef.current = true;
      return;
    }

    const [, prefix, rawNum, suffix] = match;
    const hasComma = rawNum.includes(',');
    const decimals = rawNum.includes('.') ? rawNum.split('.')[1].length : 0;
    const target = parseFloat(rawNum.replace(/,/g, ''));

    const format = (num: number) => {
      const fixed = num.toFixed(decimals);
      if (!hasComma) return `${prefix}${fixed}${suffix}`;
      const [intPart, decPart] = fixed.split('.');
      const withCommas = Number(intPart).toLocaleString('en-US');
      return `${prefix}${decPart ? `${withCommas}.${decPart}` : withCommas}${suffix}`;
    };

    const runAnimation = () => {
      if (hasRunRef.current) return;
      hasRunRef.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = progress >= 1 ? target : target * eased;
        setDisplay(progress >= 1 ? value : format(current));
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      };
      window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [value, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
};
