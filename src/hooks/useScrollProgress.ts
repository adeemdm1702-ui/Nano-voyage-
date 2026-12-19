import { RefObject, useEffect, useState } from 'react';

/**
 * Computes normalized 0..1 scroll progress for a given section element
 * using a passive scroll listener + requestAnimationFrame.
 * Respects prefers-reduced-motion by returning a settled value (0.5).
 */
export function useSectionProgress(
  ref: RefObject<HTMLElement | null>,
  mode: 'through' | 'enter' | 'sticky' = 'through'
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(mode === 'enter' ? 1 : 0.5);
      return;
    }

    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      let raw = 0;

      if (mode === 'sticky') {
        // 0 when top hits viewport top, 1 when bottom hits viewport bottom
        const scrollable = Math.max(rect.height - vh, 1);
        raw = -rect.top / scrollable;
      } else if (mode === 'enter') {
        // 0 when top enters bottom of viewport, 1 when top hits 30% of viewport
        raw = (vh - rect.top) / (vh * 0.72);
      } else {
        // 0 when top enters bottom of viewport, 1 when bottom leaves top of viewport
        raw = (vh - rect.top) / (vh + rect.height);
      }

      const clamped = Math.min(1, Math.max(0, raw));
      setProgress((prev) => (Math.abs(prev - clamped) > 0.002 ? clamped : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, mode]);

  return progress;
}

/**
 * Returns overall document scroll progress (0..1) for the top progress indicator.
 */
export function usePageScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const next = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress((prev) => (Math.abs(prev - next) > 0.001 ? next : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}
