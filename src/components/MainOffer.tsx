import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Building2, MapPin } from 'lucide-react';
import { AGENCY_INFO, Lang, UI_COPY } from '../data/content';
import { DigitReelPrice } from './DigitReelPrice';
import { RollingNumber } from './RollingNumber';
import { MagneticButton } from './MagneticButton';
import { ResponsivePicture } from './ResponsivePicture';

gsap.registerPlugin(ScrollTrigger);

interface MainOfferProps {
  lang: Lang;
  onBookMainOffer: () => void;
}

/**
 * SCENE 03 — MAIN OFFER: REAL SCROLL-DRIVEN CLIPPING MASK & PINNED SHOWCASE
 * - ALL viewports: Scene 03 overlaps Hero's bottom seam and emerges through a live
 *   scroll-scrubbed diagonal clip-path mask as the user scrolls past the Hero!
 * - Desktop: ScrollTrigger pins the viewport while the marina sunset photo morphs from
 *   full-bleed into a framed window beside the monumental 32,999 DA mechanical reel.
 * - Mobile/Tablet: Smooth native scroll (zero pin trap) with live scroll-scrubbed
 *   clip-path reveal & scale on the marina sunset photo!
 */
export function MainOffer({ lang, onBookMainOffer }: MainOfferProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const clipShellRef = useRef<HTMLDivElement | null>(null);
  const bgPhotoRef = useRef<HTMLDivElement | null>(null);
  const mobilePhotoRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const bgTypeRef = useRef<HTMLDivElement | null>(null);
  const lightBandRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const mm = gsap.matchMedia();

    // ALL VIEWPORTS: Next section emerges through a real scroll-driven diagonal clipping mask over Hero
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (clipShellRef.current) {
          gsap.fromTo(
            clipShellRef.current,
            {
              clipPath: 'polygon(0% 10%, 100% 0%, 100% 100%, 0% 100%)',
            },
            {
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 98%',
                end: 'top 25%',
                scrub: true,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    // DESKTOP: Pinned scene morphing marina sunset photo from full-bleed into framed window
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=105%',
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          bgPhotoRef.current,
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            scale: 1.1,
          },
          {
            clipPath:
              lang === 'ar'
                ? 'inset(12% 52% 12% 5% round 28px)'
                : 'inset(12% 5% 12% 52% round 28px)',
            scale: 1,
            ease: 'power2.inOut',
          },
          0
        )
          .fromTo(
            scrimRef.current,
            { opacity: 0.48 },
            { opacity: 0.14, ease: 'none' },
            0
          )
          .fromTo(
            bgTypeRef.current,
            { xPercent: -16, opacity: 0.18 },
            { xPercent: 14, opacity: 0.5, ease: 'none' },
            0
          )
          .fromTo(
            lightBandRef.current,
            { xPercent: -75, opacity: 0.2 },
            { xPercent: 170, opacity: 0.88, ease: 'none' },
            0
          )
          .fromTo(
            contentRef.current,
            { y: 54, scale: 0.94 },
            { y: 0, scale: 1, ease: 'power2.out' },
            0.04
          );
      }, sectionRef);

      return () => ctx.revert();
    });

    // MOBILE/TABLET: Live scroll-scrubbed clipping mask & zoom on marina photo (NO pin trap!)
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (mobilePhotoRef.current) {
          gsap.fromTo(
            mobilePhotoRef.current,
            {
              clipPath: 'inset(16% 10% 16% 10% round 32px)',
              scale: 1.16,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: mobilePhotoRef.current,
                start: 'top 95%',
                end: 'center 52%',
                scrub: true,
              },
            }
          );
        }

        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { y: 40, opacity: 0.6 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 90%',
                end: 'top 38%',
                scrub: true,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      id="offer"
      data-offer-scene
      className="relative z-20 -mt-14 sm:-mt-20 lg:-mt-24 text-white lg:min-h-[100svh] overflow-hidden"
    >
      {/* Scroll-scrubbed diagonal clipping shell emerging over the bottom edge of Hero */}
      <div
        ref={clipShellRef}
        data-offer-clip-shell
        className="relative w-full h-full lg:min-h-[100svh] bg-[#1B276B] flex items-center pt-24 pb-20 sm:pt-28 sm:pb-24 lg:py-0 will-change-[clip-path]"
      >
        {/* Top luminous golden seam line tracing the emerging clip edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#1BA0DD] via-[#FEDC0E] to-[#F6AC37] z-20"
        />

        {/* Ambient deep-royal backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(45,62,152,0.85)_0%,rgba(27,39,107,0.98)_55%,rgba(12,23,54,1)_100%)]"
        />

        {/* Kinetic editorial background typography */}
        <div
          ref={bgTypeRef}
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none absolute top-1/2 -translate-y-1/2 start-0 whitespace-nowrap font-display-fr font-bold text-[clamp(6rem,18vw,16rem)] leading-none kinetic-bg-type will-change-transform"
        >
          HAMMAMET · 2026
        </div>

        {/* Travelling golden beam behind the monumental price */}
        <div
          ref={lightBandRef}
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 start-0 w-[34vw] -skew-x-12 blur-3xl bg-gradient-to-r from-transparent via-[#FEDC0E]/34 to-transparent will-change-transform"
        />

        {/* Desktop full-bleed transforming marina sunset photo (shrinks smoothly into framed window!) */}
        <div
          ref={bgPhotoRef}
          className="hidden lg:block pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path,transform]"
        >
          <ResponsivePicture
            src={AGENCY_INFO.spotlightPhotoSrc}
            alt={UI_COPY.mainOffer.spotlightImgAlt[lang]}
            sizes="100vw"
            width={1080}
            height={756}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
            fallbackTitle={UI_COPY.mainOffer.spotlightCaption[lang]}
          />
          <div
            ref={scrimRef}
            aria-hidden="true"
            className="absolute inset-0 bg-[#0C1736]"
          />
        </div>

        {/* Foreground offer content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div
              ref={contentRef}
              className="lg:col-span-6 space-y-6 sm:space-y-7 will-change-transform"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#FEDC0E]">
                <span>{UI_COPY.mainOffer.sectionKicker[lang]}</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="flex items-center gap-1.5 text-white/90">
                  <Building2 className="h-4 w-4 text-[#F6AC37]" aria-hidden="true" />
                  {AGENCY_INFO.hotelName} ★★★
                </span>
              </div>

              {/* Monumental Mechanical Vertical Digit Reel Price: 32,999 DA */}
              <div className="space-y-2">
                <p className="text-sm sm:text-base font-medium text-white/82">
                  {UI_COPY.hero.startingFrom[lang]}
                </p>
                <DigitReelPrice
                  target={32999}
                  lang={lang}
                  cyclesBase={2}
                  startDelay={0.08}
                  className="font-extrabold tracking-tight text-[#FEDC0E] text-[clamp(3rem,6.8vw,5.4rem)]"
                  currencyClassName="text-2xl sm:text-4xl font-extrabold text-[#FEDC0E]"
                  variant="gold"
                />
                <p className="text-sm sm:text-base text-white/88">
                  {UI_COPY.mainOffer.startingText[lang]}
                </p>
              </div>

              <div className="h-[2px] w-full gold-divider-line" aria-hidden="true" />

              {/* Rolling Digit Duration & Date Clocks */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="rounded-xl border border-white/18 bg-[#0C1736]/65 p-4 text-center">
                  <RollingNumber
                    value="07"
                    className="text-3xl sm:text-4xl font-extrabold text-[#FEDC0E]"
                    delayMs={100}
                  />
                  <p className="mt-1.5 text-xs font-semibold text-white/82">
                    {lang === 'ar' ? 'أيام' : 'JOURS'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/18 bg-[#0C1736]/65 p-4 text-center">
                  <RollingNumber
                    value="05"
                    className="text-3xl sm:text-4xl font-extrabold text-[#FEDC0E]"
                    delayMs={220}
                  />
                  <p className="mt-1.5 text-xs font-semibold text-white/82">
                    {lang === 'ar' ? 'ليالي' : 'NUITS'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/18 bg-[#0C1736]/65 p-4 text-center">
                  <RollingNumber
                    value="26"
                    className="text-3xl sm:text-4xl font-extrabold text-white"
                    delayMs={340}
                  />
                  <p className="mt-1.5 text-xs font-semibold text-[#F6AC37]">
                    {lang === 'ar' ? 'ديسمبر 2026' : 'DÉC. 2026'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/18 bg-[#0C1736]/65 p-4 text-center">
                  <RollingNumber
                    value="01"
                    className="text-3xl sm:text-4xl font-extrabold text-white"
                    delayMs={460}
                  />
                  <p className="mt-1.5 text-xs font-semibold text-[#1BA0DD]">
                    {lang === 'ar' ? 'جانفي 2027' : 'JANV. 2027'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-white/80">
                <MapPin className="h-4 w-4 text-[#FEDC0E] shrink-0" aria-hidden="true" />
                <span>{AGENCY_INFO.destination[lang]}</span>
                <span aria-hidden="true" className="text-white/35">·</span>
                <span>{lang === 'ar' ? 'النقل + الإقامة' : 'Transport + Hébergement'}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton strength={0.22}>
                  <button
                    type="button"
                    onClick={onBookMainOffer}
                    className="btn-gold-glow inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 rounded-xl bg-[#FEDC0E] px-8 text-sm sm:text-base font-bold text-[#0C1736] shadow-xl transition-colors hover:bg-[#F6AC37] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{UI_COPY.mainOffer.ctaBook[lang]}</span>
                    <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                  </button>
                </MagneticButton>

                <a
                  href="#hotel"
                  className="inline-flex h-13 sm:h-14 items-center justify-center rounded-xl border border-white/30 bg-[#0C1736]/45 px-6 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  {UI_COPY.nav.hotel[lang]}
                </a>
              </div>
            </div>

            {/* Mobile/Tablet dedicated scroll-scrubbed Marina sunset photo */}
            <div className="lg:hidden">
              <div
                ref={mobilePhotoRef}
                data-offer-mobile-photo
                className="relative overflow-hidden rounded-3xl shadow-2xl aspect-[4/3] bg-[#0C1736] ring-1 ring-white/15 will-change-[clip-path,transform]"
              >
                <ResponsivePicture
                  src={AGENCY_INFO.spotlightPhotoSrc}
                  alt={UI_COPY.mainOffer.spotlightImgAlt[lang]}
                  sizes="100vw"
                  width={1080}
                  height={756}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                  fallbackTitle={UI_COPY.mainOffer.spotlightCaption[lang]}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C1736]/82 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-bold text-[#FEDC0E]">
                    {UI_COPY.mainOffer.spotlightCaption[lang]}
                  </p>
                  <p className="mt-1 text-xs text-white/88 leading-relaxed">
                    {UI_COPY.mainOffer.transparencyNote[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
