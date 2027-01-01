import React, { useEffect, useRef } from 'react';

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Lightweight GPU-composited magnetic pull wrapper for primary CTAs and actions.
 * Disabled automatically on touch devices and under prefers-reduced-motion.
 */
export const MagneticWrap: React.FC<MagneticWrapProps> = ({
  children,
  className = '',
  strength = 0.24,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const targetRef = useRef<{ dx: number; dy: number } | null>(null);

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
    const t = targetRef.current;
    if (!el || !t) return;
    el.style.transform = `translate3d(${t.dx.toFixed(2)}px, ${t.dy.toFixed(2)}px, 0)`;
  };

  const handlePointerEnter = () => {
    if (!canAnimate() || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !canAnimate() || !ref.current) return;
    if (!rectRef.current) rectRef.current = ref.current.getBoundingClientRect();
    const r = rectRef.current;
    const dx = Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * strength));
    const dy = Math.max(-7, Math.min(7, (e.clientY - (r.top + r.height / 2)) * strength));
    targetRef.current = { dx, dy };
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(paint);
    }
  };

  const handlePointerLeave = () => {
    targetRef.current = null;
    rectRef.current = null;
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`magnetic-wrap inline-block ${className}`}
    >
      {children}
    </div>
  );
};
