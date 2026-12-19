import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AGENCY_INFO, Lang } from '../data/content';

interface IntroSequenceProps {
  lang: Lang;
  onComplete: () => void;
}

/**
 * SCENE 01 — FULL-SCREEN CINEMATIC SVG-MASKED INTRO
 * - Multiple moving blue & golden diagonal light layers
 * - Real <svg><mask> expanding reveal across the official untouched NANOU logo
 * - Dramatic split double-curtain exit opening straight into Scene 02 Hammamet hero
 * - Zero scroll locking; skippable at any time; fast mobile duration.
 */
export function IntroSequence({ lang, onComplete }: IntroSequenceProps) {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const topDoorRef = useRef<HTMLDivElement | null>(null);
  const bottomDoorRef = useRef<HTMLDivElement | null>(null);
  const maskCircleRef = useRef<SVGCircleElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const beam1Ref = useRef<HTMLDivElement | null>(null);
  const beam2Ref = useRef<HTMLDivElement | null>(null);
  const beam3Ref = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });
      tlRef.current = tl;

      // Sweeping blue & golden diagonal light beams
      tl.fromTo(
        beam1Ref.current,
        { xPercent: -130, opacity: 0 },
        {
          xPercent: 180,
          opacity: 0.9,
          duration: isMobile ? 1.0 : 1.35,
          ease: 'power2.inOut',
        },
        0
      )
        .fromTo(
          beam2Ref.current,
          { xPercent: 140, opacity: 0 },
          {
            xPercent: -160,
            opacity: 0.75,
            duration: isMobile ? 1.05 : 1.4,
            ease: 'power2.inOut',
          },
          0.1
        )
        .fromTo(
          beam3Ref.current,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: isMobile ? 0.58 : 0.85,
            ease: 'power3.inOut',
          },
          0.18
        )
        // Real SVG mask circle expanding across official NANOU logo
        .fromTo(
          maskCircleRef.current,
          { attr: { r: 0 } },
          {
            attr: { r: 160 },
            duration: isMobile ? 0.72 : 1.05,
            ease: 'power4.inOut',
          },
          0.12
        )
        // Golden rim stroke drawing around the crest
        .fromTo(
          ringRef.current,
          { strokeDashoffset: 660 },
          {
            strokeDashoffset: 0,
            duration: isMobile ? 0.75 : 1.05,
            ease: 'power3.inOut',
          },
          0.15
        )
        .fromTo(
          captionRef.current,
          { opacity: 0, y: 20, letterSpacing: '0.28em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.12em',
            duration: isMobile ? 0.45 : 0.65,
            ease: 'power3.out',
          },
          0.55
        )
        // Fade center emblem just before split doors open
        .to(
          [contentRef.current, beam3Ref.current],
          {
            opacity: 0,
            scale: 1.08,
            duration: 0.28,
            ease: 'power2.in',
          },
          isMobile ? 1.15 : 1.55
        )
        // Dramatic split double-curtain doors opening apart into Scene 02!
        .to(
          topDoorRef.current,
          {
            yPercent: -102,
            duration: isMobile ? 0.56 : 0.78,
            ease: 'power4.inOut',
          },
          isMobile ? 1.25 : 1.65
        )
        .to(
          bottomDoorRef.current,
          {
            yPercent: 102,
            duration: isMobile ? 0.56 : 0.78,
            ease: 'power4.inOut',
          },
          isMobile ? 1.25 : 1.65
        );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [onComplete]);

  const handleSkip = () => {
    tlRef.current?.kill();
    setDone(true);
    onComplete();
  };

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      className="fixed inset-0 z-[100] pointer-events-none"
    >
      {/* Top Split Curtain Door */}
      <div
        ref={topDoorRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#070E24] via-[#0C1736] to-[#1B276B] border-b border-[#FEDC0E]/35 will-change-transform"
      />
      {/* Bottom Split Curtain Door */}
      <div
        ref={bottomDoorRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070E24] via-[#0C1736] to-[#1B276B] border-t border-[#FEDC0E]/35 will-change-transform"
      />

      {/* Moving diagonal blue & golden light beams */}
      <div
        ref={beam1Ref}
        aria-hidden="true"
        className="absolute inset-y-0 start-0 w-[34vw] -skew-x-18 bg-gradient-to-r from-transparent via-[#1BA0DD]/40 to-transparent will-change-transform"
      />
      <div
        ref={beam2Ref}
        aria-hidden="true"
        className="absolute inset-y-0 end-0 w-[28vw] skew-x-18 bg-gradient-to-r from-transparent via-[#FEDC0E]/38 to-transparent will-change-transform"
      />

      {/* Luminous horizontal horizon line */}
      <div
        ref={beam3Ref}
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#FEDC0E] to-transparent will-change-transform"
      />

      {/* SVG-Masked Official NANOU Logo Reveal */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <div className="relative h-44 w-44 sm:h-56 sm:w-56">
          <svg
            viewBox="0 0 220 220"
            className="h-full w-full drop-shadow-[0_24px_55px_rgba(0,0,0,0.5)]"
            aria-label={AGENCY_INFO.brandName}
          >
            <defs>
              <mask id="nanou-logo-reveal-mask">
                <rect width="220" height="220" fill="black" />
                <circle
                  ref={maskCircleRef}
                  cx="110"
                  cy="110"
                  r="0"
                  fill="white"
                />
              </mask>
              <linearGradient id="nanou-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEDC0E" />
                <stop offset="50%" stopColor="#F6AC37" />
                <stop offset="100%" stopColor="#1BA0DD" />
              </linearGradient>
            </defs>

            {/* White emblem backing + official untouched logo inside animated SVG mask */}
            <g mask="url(#nanou-logo-reveal-mask)">
              <circle cx="110" cy="110" r="98" fill="#FFFFFF" />
              <image
                href="/assets/images/nanou_logo-256.webp"
                x="22"
                y="22"
                width="176"
                height="176"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>

            {/* Animated golden-blue rim circle drawing around logo */}
            <circle
              ref={ringRef}
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="url(#nanou-rim-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="660"
              strokeDashoffset="660"
              transform="rotate(-90 110 110)"
            />
          </svg>
        </div>

        <div ref={captionRef} className="mt-6 text-center text-white">
          <p className="text-base sm:text-xl font-extrabold">
            {AGENCY_INFO.brandName}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#FEDC0E] tracking-wide">
            {lang === 'ar'
              ? 'ياسمين الحمامات – تونس · 2026 / 2027'
              : 'Yasmine Hammamet – Tunisie · 2026 / 2027'}
          </p>
        </div>
      </div>

      {/* Skip button (always clickable!) */}
      <button
        type="button"
        onClick={handleSkip}
        className="pointer-events-auto absolute bottom-8 end-6 sm:end-10 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/35 bg-[#0C1736]/70 px-5 text-xs font-bold text-white transition-colors hover:bg-[#FEDC0E] hover:text-[#0C1736] hover:border-[#FEDC0E] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E]"
      >
        {lang === 'ar' ? 'تخطي المقدمة' : "Passer l'intro"}
      </button>
    </div>
  );
}
