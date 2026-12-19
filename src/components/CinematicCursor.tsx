import { useEffect, useRef, useState } from 'react';
import { Lang } from '../data/content';

interface CinematicCursorProps {
  lang: Lang;
}

/**
 * Subtle luxury golden ring cursor enabled strictly on fine-pointer desktops.
 * Automatically disabled on touch devices and under prefers-reduced-motion.
 */
export function CinematicCursor({ lang }: CinematicCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'cta' | 'gallery'>('default');
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: -100, y: -100, tx: -100, ty: -100 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    let rafId = 0;

    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.16;
      p.y += (p.ty - p.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="gallery"]')) {
        setMode('gallery');
      } else if (target.closest('button, a, [data-cursor="cta"]')) {
        setMode('cta');
      } else {
        setMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        mode === 'gallery'
          ? 'h-16 w-16 bg-[#FEDC0E]/92 border border-[#FEDC0E] text-[#0C1736] shadow-lg'
          : mode === 'cta'
          ? 'h-11 w-11 bg-[#FEDC0E]/16 border border-[#FEDC0E]'
          : 'h-7 w-7 border border-[#2D3E98]/45 bg-[#2D3E98]/5'
      }`}
    >
      {mode === 'gallery' && (
        <span className="text-[11px] font-extrabold tracking-wide whitespace-nowrap">
          {lang === 'ar' ? 'عرض' : 'VOIR'}
        </span>
      )}
    </div>
  );
}
