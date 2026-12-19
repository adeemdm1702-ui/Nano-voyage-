import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lang } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface DigitReelPriceProps {
  target: number;
  lang: Lang;
  className?: string;
  currencyClassName?: string;
  /** Set true on above-the-fold Hero card so reels trigger as soon as intro opens */
  immediate?: boolean;
  /** Wait until this is true before triggering (e.g., introDone) */
  ready?: boolean;
  /** Extra delay in seconds after trigger before spinning (lets parent card arrive first) */
  startDelay?: number;
  /** Incremented when visitor clicks/selects a package card to replay a tactile mechanical roll */
  emphasisKey?: number;
  variant?: 'gold' | 'royal';
  cyclesBase?: number;
}

const ONE_CYCLE = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const ROW_EM = 1.12;

/**
 * MECHANICAL VERTICAL DIGIT REELS
 * Each digit of 32,999 DA (or 15,999 / 19,999 DA) is an independent multi-cycle vertical
 * odometer drum driven by GSAP translateY GPU transforms with real acceleration/deceleration
 * (StrictMode-safe: never locks out replay if an effect unmounts mid-spin!).
 */
export function DigitReelPrice({
  target,
  lang,
  className = '',
  currencyClassName = '',
  immediate = false,
  ready = true,
  startDelay = 0,
  emphasisKey = 0,
  variant = 'gold',
  cyclesBase = 2,
}: DigitReelPriceProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const sweepRef = useRef<HTMLSpanElement | null>(null);
  const hasCompletedRef = useRef(false);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  const formatted = useMemo(() => {
    const raw = String(target);
    return raw.replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'ar' ? ',' : ' ');
  }, [target, lang]);

  // Keep digit array independent of lang separator so language toggles never rebuild strips
  const baseDigits = useMemo(() => String(target).split(''), [target]);

  const reelStructure = useMemo(() => {
    const sep = lang === 'ar' ? ',' : ' ';
    const items: Array<{
      isDigit: boolean;
      ch: string;
      strip: string[];
      finalIndex: number;
      totalRows: number;
      ord: number;
      key: string;
    }> = [];

    const len = baseDigits.length;
    baseDigits.forEach((d, idx) => {
      const fromRight = len - 1 - idx;
      if (idx > 0 && (len - idx) % 3 === 0) {
        items.push({
          isDigit: false,
          ch: sep,
          strip: [],
          finalIndex: 0,
          totalRows: 1,
          ord: -1,
          key: `sep-${fromRight}`,
        });
      }

      const targetDigit = Number(d);
      // Leftmost column spins fewer cycles and locks first; rightmost column spins longest
      const cycles = cyclesBase + idx;
      const strip: string[] = [];
      for (let c = 0; c <= cycles; c++) {
        strip.push(...ONE_CYCLE);
      }
      items.push({
        isDigit: true,
        ch: d,
        strip,
        finalIndex: cycles * 10 + targetDigit,
        totalRows: strip.length,
        ord: idx,
        key: `digit-${fromRight}-${d}`,
      });
    });

    return items;
  }, [baseDigits, cyclesBase, lang]);

  useEffect(() => {
    if (!ready) return;
    const node = containerRef.current;
    if (!node) return;

    const getStrips = () =>
      Array.from(node.querySelectorAll<HTMLElement>('[data-reel-strip]'));

    const snapToFinal = () => {
      getStrips().forEach((el) => {
        const finalIdx = Number(el.dataset.finalIndex || 0);
        const total = Number(el.dataset.totalRows || 1);
        gsap.set(el, { yPercent: -(finalIdx / total) * 100 });
      });
    };

    // If the roll genuinely completed earlier, keep exact landed position
    if (hasCompletedRef.current) {
      snapToFinal();
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      hasCompletedRef.current = true;
      snapToFinal();
      return;
    }

    const isMobile = window.innerWidth < 768;

    const runMechanicalRoll = (delaySec = 0) => {
      const strips = getStrips();
      if (strips.length === 0) return;

      activeTlRef.current?.kill();

      const tl = gsap.timeline({
        delay: delaySec,
        onComplete: () => {
          hasCompletedRef.current = true;
          snapToFinal();
        },
      });
      activeTlRef.current = tl;

      // Park every drum visibly at '0' before rolling so movement is unmistakable
      strips.forEach((el, idx) => {
        const startDigit = idx % 2 === 0 ? 0 : 1;
        const total = Number(el.dataset.totalRows || 1);
        gsap.set(el, { yPercent: -(startDigit / total) * 100 });
      });

      // Roll every column independently with smooth mechanical acceleration & braking
      strips.forEach((el, idx) => {
        const finalIdx = Number(el.dataset.finalIndex || 0);
        const total = Number(el.dataset.totalRows || 1);
        const duration = (isMobile ? 1.45 : 1.75) + idx * 0.24;

        tl.to(
          el,
          {
            yPercent: -(finalIdx / total) * 100,
            duration,
            ease: 'power3.inOut',
          },
          idx * 0.1
        );
      });

      // Tactile lock-in pulse + golden flash sweep when final column settles
      tl.fromTo(
        node,
        { scale: 1 },
        {
          scale: 1.07,
          duration: 0.18,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
        },
        '-=0.14'
      );

      if (sweepRef.current) {
        tl.fromTo(
          sweepRef.current,
          { xPercent: -135, opacity: 0 },
          {
            xPercent: 260,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.inOut',
          },
          '-=0.28'
        ).to(sweepRef.current, { opacity: 0, duration: 0.12 });
      }
    };

    if (immediate) {
      const ctx = gsap.context(() => {
        runMechanicalRoll(startDelay);
      }, node);
      return () => {
        activeTlRef.current?.kill();
        ctx.revert();
      };
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: node,
        start: 'top 92%',
        once: true,
        onEnter: () => runMechanicalRoll(startDelay),
      });

      // Safety trigger if element is already above or inside viewport when mounted
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        runMechanicalRoll(startDelay);
      }
    }, node);

    return () => {
      activeTlRef.current?.kill();
      ctx.revert();
    };
    // Depend only on readiness/timing/target (NOT lang!) so AR/FR toggle never breaks a live spin
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, immediate, startDelay, target]);

  // Keep landed final digit position mathematically synced if lang flips separator
  useEffect(() => {
    if (!hasCompletedRef.current || !containerRef.current) return;
    containerRef.current
      .querySelectorAll<HTMLElement>('[data-reel-strip]')
      .forEach((el) => {
        const finalIdx = Number(el.dataset.finalIndex || 0);
        const total = Number(el.dataset.totalRows || 1);
        gsap.set(el, { yPercent: -(finalIdx / total) * 100 });
      });
  }, [lang]);

  // Replay crisp one-digit mechanical nudge + golden sheen when user selects a package card
  useEffect(() => {
    if (!emphasisKey || !containerRef.current || !hasCompletedRef.current) return;
    const node = containerRef.current;
    const ctx = gsap.context(() => {
      const strips = Array.from(node.querySelectorAll<HTMLElement>('[data-reel-strip]'));
      strips.forEach((el, idx) => {
        const finalIdx = Number(el.dataset.finalIndex || 0);
        const total = Number(el.dataset.totalRows || 1);
        const bounceFromIdx = Math.max(0, finalIdx - 4);
        gsap.fromTo(
          el,
          { yPercent: -(bounceFromIdx / total) * 100 },
          {
            yPercent: -(finalIdx / total) * 100,
            duration: 0.45 + idx * 0.08,
            ease: 'power3.out',
          }
        );
      });

      gsap.fromTo(
        node,
        { scale: 1 },
        { scale: 1.07, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }
      );

      if (sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { xPercent: -135, opacity: 0.9 },
          { xPercent: 250, opacity: 0, duration: 0.6, ease: 'power2.inOut' }
        );
      }
    }, node);
    return () => ctx.revert();
  }, [emphasisKey]);

  return (
    <span
      ref={containerRef}
      dir="ltr"
      aria-label={`${formatted} ${lang === 'ar' ? 'دج' : 'DA'}`}
      data-price-reel={target}
      className={`relative inline-flex items-baseline gap-[0.04em] overflow-hidden rounded-lg px-1.5 -mx-1.5 tabular-nums leading-none ${className}`}
    >
      {reelStructure.map((item) => {
        if (!item.isDigit) {
          return (
            <span
              key={item.key}
              aria-hidden="true"
              className="inline-block select-none px-[0.03em]"
              style={{ lineHeight: `${ROW_EM}em` }}
            >
              {item.ch === ' ' ? '\u2009' : item.ch}
            </span>
          );
        }

        return (
          <span
            key={item.key}
            aria-hidden="true"
            className="relative inline-block overflow-hidden align-bottom"
            style={{
              height: `${ROW_EM}em`,
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
            }}
          >
            <span
              data-reel-strip
              data-final-index={item.finalIndex}
              data-total-rows={item.totalRows}
              className="flex flex-col will-change-transform"
            >
              {item.strip.map((digit, dIdx) => (
                <span
                  key={dIdx}
                  className="block text-center"
                  style={{ height: `${ROW_EM}em`, lineHeight: `${ROW_EM}em` }}
                >
                  {digit}
                </span>
              ))}
            </span>
          </span>
        );
      })}

      <span
        className={`ms-[0.22em] ${currencyClassName}`}
        style={{ lineHeight: `${ROW_EM}em` }}
      >
        {lang === 'ar' ? 'دج' : 'DA'}
      </span>

      {/* Golden flash sweep on exact mechanical landing */}
      <span
        ref={sweepRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 w-1/2 -skew-x-18 opacity-0 ${
          variant === 'gold'
            ? 'bg-gradient-to-r from-transparent via-white/85 to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#FEDC0E]/75 to-transparent'
        }`}
      />
    </span>
  );
}
