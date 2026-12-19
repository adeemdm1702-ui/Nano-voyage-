import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, CalendarDays, MessageCircle } from 'lucide-react';
import { AGENCY_INFO, Lang, UI_COPY } from '../data/content';
import { DigitReelPrice } from './DigitReelPrice';
import { RollingNumber } from './RollingNumber';
import { CharReveal } from './SplitTextReveal';
import { MagneticButton } from './MagneticButton';
import { ResponsivePicture } from './ResponsivePicture';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  lang: Lang;
  introDone: boolean;
  onDiscoverClick: () => void;
  onBookMainOffer: () => void;
}

/**
 * SCENE 02 — HERO CINEMATIC TRANSFORMATION
 * Separates entrance camera reveal (bgEntranceRef) from continuous scroll-driven
 * transformation (bgScrollRef) so GSAP tweens never conflict!
 * Runs live scroll-driven scale/position/parallax across ALL viewports (mobile, tablet, desktop).
 */
export function Hero({
  lang,
  introDone,
  onDiscoverClick,
  onBookMainOffer,
}: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgMaskRef = useRef<HTMLDivElement | null>(null);
  const bgEntranceRef = useRef<HTMLDivElement | null>(null);
  const bgScrollRef = useRef<HTMLDivElement | null>(null);
  const headlineGroupRef = useRef<HTMLDivElement | null>(null);
  const offerCardRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const diagonalEdgeRef = useRef<HTMLDivElement | null>(null);

  // Opening cinematic reveal (runs smoothly as intro split-doors open)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !introDone) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgMaskRef.current,
        { clipPath: 'inset(8% 6% 8% 6% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          duration: isMobile ? 0.95 : 1.35,
          ease: 'power4.out',
          clearProps: 'clipPath',
        }
      );

      gsap.fromTo(
        bgEntranceRef.current,
        { scale: 1.24 },
        {
          scale: 1,
          duration: isMobile ? 1.2 : 1.65,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        offerCardRef.current,
        { x: lang === 'ar' ? -44 : 44, y: 26, scale: 0.94, opacity: 0 },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.72,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [introDone, lang]);

  // REAL SCROLL-DRIVEN HERO TRANSFORMATION across ALL viewports (mobile + tablet + desktop)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const isMobile = window.innerWidth < 768;

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Dedicated scroll wrapper zooms BEYOND its frame & drifts downward — ZERO tween conflict!
        scrollTl
          .to(
            bgScrollRef.current,
            {
              scale: isMobile ? 1.22 : 1.32,
              yPercent: isMobile ? 16 : 22,
              ease: 'none',
            },
            0
          )
          // Darken scrim smoothly as Hero recedes beneath Scene 03
          .to(
            scrimRef.current,
            {
              opacity: 0.88,
              ease: 'none',
            },
            0
          )
          // Headline layer drifts upward faster than the photograph
          .to(
            headlineGroupRef.current,
            {
              y: isMobile ? -64 : -110,
              opacity: 0.18,
              ease: 'none',
            },
            0
          )
          // Price card drifts upward at a different speed & slight diagonal shift
          .to(
            offerCardRef.current,
            {
              y: isMobile ? -32 : -58,
              x: lang === 'ar' ? (isMobile ? -10 : -28) : isMobile ? 10 : 28,
              scale: 0.94,
              ease: 'none',
            },
            0
          )
          // Rising diagonal golden-blue curtain seam pulls up over the bottom of Hero
          .fromTo(
            diagonalEdgeRef.current,
            { yPercent: 100 },
            {
              yPercent: 0,
              ease: 'none',
            },
            0.25
          );
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [lang]);

  const headlineWords = UI_COPY.hero.headline[lang].split(' ');

  return (
    <section
      ref={heroRef}
      id="top"
      data-hero-scene
      className="relative z-10 min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0C1736] text-white pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pb-28"
    >
      {/* Layer 1: Clipping mask container (entrance only) */}
      <div
        ref={bgMaskRef}
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden will-change-[clip-path]"
      >
        {/* Layer 2: Dedicated continuous ScrollTrigger transform wrapper */}
        <div
          ref={bgScrollRef}
          data-hero-scroll-bg
          className="h-full w-full will-change-transform origin-center"
        >
          {/* Layer 3: Dedicated entrance camera zoom wrapper (never conflicts with scroll!) */}
          <div
            ref={bgEntranceRef}
            className="h-full w-full will-change-transform origin-center"
          >
            <ResponsivePicture
              src={AGENCY_INFO.heroPhotoSrc}
              alt={UI_COPY.hero.heroImgAlt[lang]}
              sizes="100vw"
              width={1080}
              height={720}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0C1736]/80 via-[#0C1736]/42 to-[#0C1736]/88"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#2D3E98]/45 via-transparent to-[#085FAF]/30"
      />
      {/* Dynamic scroll-scrubbed dim layer for dramatic recession under Scene 03 */}
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#070E24] opacity-0 will-change-[opacity]"
      />

      {/* Ambient light layers (desktop/tablet) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -top-24 end-10 h-96 w-96 rounded-full bg-[#FEDC0E]/18 blur-3xl animate-soft-glow"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute bottom-10 start-0 h-64 w-64 rounded-full bg-[#1BA0DD]/22 blur-3xl animate-soft-glow"
      />

      {/* Main layered editorial content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Headline column entering word-by-word through clipping masks */}
          <div
            ref={headlineGroupRef}
            data-hero-headline
            className="lg:col-span-7 xl:col-span-8 space-y-5 sm:space-y-6 will-change-transform"
          >
            <div
              className={`text-xs sm:text-sm font-semibold tracking-wide text-[#FEDC0E] flex flex-wrap items-center gap-x-3 gap-y-1 ${
                introDone ? 'animate-hero-up hero-delay-1' : 'opacity-0'
              }`}
            >
              <CharReveal
                text="NANOU VOYAGE"
                active={introDone}
                baseDelayMs={160}
                staggerMs={30}
                className="font-extrabold tracking-[0.12em]"
              />
              <span aria-hidden="true" className="text-white/50">·</span>
              <span className="text-white/92">{UI_COPY.hero.kicker[lang]}</span>
            </div>

            <h1
              key={lang}
              className={`text-balance font-extrabold tracking-tight text-white ${
                lang === 'ar'
                  ? 'text-[clamp(2rem,4.7vw,3.95rem)] leading-[1.24]'
                  : 'font-display-fr text-[clamp(2.45rem,5.4vw,4.55rem)] leading-[1.08]'
              }`}
            >
              {headlineWords.map((word, idx) => (
                <span
                  key={`${lang}-${word}-${idx}`}
                  className="inline-block overflow-hidden align-bottom pb-1 me-[0.26em]"
                >
                  <span
                    className={introDone ? 'animate-word-rise' : 'opacity-0'}
                    style={{ animationDelay: `${220 + idx * 85}ms` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p
              key={`sub-${lang}`}
              dir={lang === 'ar' ? 'ltr' : 'rtl'}
              className={`text-sm sm:text-base md:text-lg text-white/84 max-w-2xl leading-relaxed ${
                lang === 'ar'
                  ? 'font-display-fr italic text-end sm:text-start'
                  : 'font-arabic text-end'
              } ${introDone ? 'animate-hero-up hero-delay-3' : 'opacity-0'}`}
            >
              {UI_COPY.hero.secondaryLine[lang]}
            </p>

            <p
              className={`text-sm sm:text-base text-white/88 max-w-2xl leading-relaxed ${
                introDone ? 'animate-hero-up hero-delay-3' : 'opacity-0'
              }`}
            >
              {UI_COPY.hero.subtitle[lang]}
            </p>

            <div
              className={`flex flex-wrap items-center gap-4 pt-2 ${
                introDone ? 'animate-hero-up hero-delay-4' : 'opacity-0'
              }`}
            >
              <MagneticButton strength={0.22}>
                <button
                  type="button"
                  onClick={onDiscoverClick}
                  className="btn-gold-glow group inline-flex h-12 sm:h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[#FEDC0E] px-7 text-sm sm:text-base font-bold text-[#0C1736] shadow-lg transition-colors duration-200 hover:bg-[#F6AC37] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
                >
                  <span>{UI_COPY.hero.discoverCta[lang]}</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <button
                  type="button"
                  onClick={onBookMainOffer}
                  className="inline-flex h-12 sm:h-[54px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-sm sm:text-base font-semibold text-white md:backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 hover:border-[#FEDC0E]/70 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.hero.reserveLink[lang]}</span>
                </button>
              </MagneticButton>
            </div>
          </div>

          {/* Mechanical Vertical Digit Reel Price Card (32,999 DA) */}
          <div
            ref={offerCardRef}
            data-hero-card
            className="lg:col-span-5 xl:col-span-4 will-change-transform"
          >
            <div className="price-shine relative rounded-2xl border border-[#FEDC0E]/50 bg-[#1B276B]/95 md:bg-[#1B276B]/90 md:backdrop-blur-md p-6 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between gap-2 text-xs text-white/85 mb-3">
                <span className="font-semibold">
                  {AGENCY_INFO.hotelName} · {AGENCY_INFO.hotelStars}★
                </span>
                <span className="text-[#FEDC0E] font-bold flex items-center gap-1 tabular-nums">
                  <RollingNumber value="07" delayMs={250} />
                  <span>/</span>
                  <RollingNumber value="05" delayMs={380} />
                  <span className="ms-1 font-normal text-white/80">
                    {lang === 'ar' ? 'أيام / ليالي' : 'J / N'}
                  </span>
                </span>
              </div>

              <div className="h-px w-full gold-divider-line mb-4 opacity-75" aria-hidden="true" />

              <p className="text-xs sm:text-sm text-white/80 mb-2">
                {UI_COPY.hero.startingFrom[lang]}
              </p>

              <div className="flex items-baseline gap-2 flex-wrap">
                <DigitReelPrice
                  target={32999}
                  lang={lang}
                  immediate
                  ready={introDone}
                  startDelay={0.35}
                  cyclesBase={2}
                  className="text-[clamp(2.15rem,3.8vw,3rem)] font-extrabold tracking-tight text-[#FEDC0E]"
                  currencyClassName="text-lg sm:text-xl font-bold text-[#FEDC0E]"
                  variant="gold"
                />
                <span className="text-sm text-white/82">
                  {UI_COPY.hero.only[lang]}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <span className="flex items-center gap-1.5 text-white/70">
                    <CalendarDays className="h-3.5 w-3.5 text-[#FEDC0E]" aria-hidden="true" />
                    {UI_COPY.hero.departLabel[lang]}
                  </span>
                  <p className="font-semibold text-white tabular-nums flex items-center gap-1">
                    <RollingNumber value="26" delayMs={420} />
                    <span>{lang === 'ar' ? 'ديسمبر' : 'déc.'}</span>
                    <RollingNumber value="2026" delayMs={520} />
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="flex items-center gap-1.5 text-white/70">
                    <CalendarDays className="h-3.5 w-3.5 text-[#1BA0DD]" aria-hidden="true" />
                    {UI_COPY.hero.returnLabel[lang]}
                  </span>
                  <p className="font-semibold text-white tabular-nums flex items-center gap-1">
                    <RollingNumber value="01" delayMs={480} />
                    <span>{lang === 'ar' ? 'جانفي' : 'janv.'}</span>
                    <RollingNumber value="2027" delayMs={580} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom destination strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 mt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-white/82">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>{AGENCY_INFO.destination[lang]}</span>
          <span aria-hidden="true" className="text-white/40">·</span>
          <span>{AGENCY_INFO.hotelName} ★★★</span>
        </div>
        <a
          href="#offer"
          className="inline-flex items-center gap-2 text-white/90 hover:text-[#FEDC0E] transition-colors whitespace-nowrap"
        >
          <span dir="ltr" className="tabular-nums">{AGENCY_INFO.phoneDisplay}</span>
          <span aria-hidden="true" className="h-4 w-px bg-white/30" />
          <ArrowDown className="h-3.5 w-3.5 animate-gentle-float" aria-hidden="true" />
        </a>
      </div>

      {/* Rising diagonal blue-gold seam across ALL viewports into Scene 03 */}
      <div
        ref={diagonalEdgeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-20 sm:h-28 bg-gradient-to-b from-[#FEDC0E]/20 via-[#1B276B] to-[#1B276B] [clip-path:polygon(0_100%,100%_0,100%_100%)] will-change-transform"
      />
    </section>
  );
}
