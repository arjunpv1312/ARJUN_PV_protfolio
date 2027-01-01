import React, { useEffect, useRef } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum subtle 3D tilt angle in degrees (0 disables tilt and keeps spotlight only) */
  maxTilt?: number;
  onMouseEnter?: () => void;
  onFocus?: () => void;
}

/**
 * GPU-composited cursor-reactive spotlight and optional subtle 3D tilt wrapper.
 * Uses cached bounding rects + requestAnimationFrame + CSS variables so mouse
 * movement triggers zero React re-renders and zero layout thrashing.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  maxTilt = 4,
  onMouseEnter,
  onFocus,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const pointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const clear = () => {
      rectRef.current = null;
    };
    window.addEventListener('resize', clear, { passive: true });
    window.addEventListener('scroll', clear, { passive: true });
    return () => {
      window.removeEventListener('resize', clear);
      window.removeEventListener('scroll', clear);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const canAnimate = () =>
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const paint = () => {
    rafRef.current = 0;
    const el = ref.current;
    const pt = pointRef.current;
    if (!el || !pt) return;
    if (!rectRef.current) rectRef.current = el.getBoundingClientRect();
    const rect = rectRef.current;
    const x = pt.x - rect.left;
    const y = pt.y - rect.top;
    el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (maxTilt > 0 && rect.width > 0 && rect.height > 0) {
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      const rx = (-ny * maxTilt * 2).toFixed(2);
      const ry = (nx * maxTilt * 2).toFixed(2);
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    }
  };

  const handlePointerEnter = () => {
    onMouseEnter?.();
    if (!canAnimate() || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !canAnimate()) return;
    pointRef.current = { x: e.clientX, y: e.clientY };
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(paint);
    }
  };

  const handlePointerLeave = () => {
    pointRef.current = null;
    rectRef.current = null;
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    el.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onFocus={onFocus}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
};
