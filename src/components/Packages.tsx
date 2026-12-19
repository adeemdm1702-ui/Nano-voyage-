import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bus, Building2, Clock, CalendarDays, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Lang, PACKAGES, PackageId, UI_COPY } from '../data/content';
import { DigitReelPrice } from './DigitReelPrice';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface PackagesProps {
  lang: Lang;
  selectedPackageId: PackageId;
  onSelectPackage: (id: PackageId, scrollToBooking?: boolean) => void;
}

/**
 * SCENE 07 — ACCOMMODATION OPTIONS
 * Animated SVG branching lines fan from Scene 06 timeline straight into 3 cards.
 * Each card wrapper runs its own distinct GSAP entrance choreography (swing/rotate vs diagonal clip scale)
 * while the inner article handles interactive selection focus (golden rim expand + sibling recede).
 * Prices use real physical vertical digit reels (32,999 / 15,999 / 19,999 DA).
 */
export function Packages({
  lang,
  selectedPackageId,
  onSelectPackage,
}: PackagesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fanPathsRef = useRef<SVGSVGElement | null>(null);
  const cardMotionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [pulseMap, setPulseMap] = useState<Record<string, number>>({});
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const paths = fanPathsRef.current?.querySelectorAll('path');
        if (paths && paths.length > 0) {
          paths.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(p, {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 88%',
                end: 'top 44%',
                scrub: 0.6,
              },
            });
          });
        }

        const [c0, c1, c2] = cardMotionRefs.current;
        const dirSign = lang === 'ar' ? 1 : -1;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.packages-grid',
            start: 'top 82%',
            once: true,
          },
        });

        if (c0) {
          tl.fromTo(
            c0,
            {
              opacity: 0,
              x: 56 * dirSign,
              y: 34,
              rotation: 3.5 * dirSign,
              transformPerspective: 1000,
              rotateY: -10 * dirSign,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotation: 0,
              rotateY: 0,
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0
          );
        }

        if (c1) {
          tl.fromTo(
            c1,
            {
              opacity: 0.25,
              y: 44,
              scale: 0.9,
              clipPath: 'polygon(0 18%, 100% 0%, 100% 82%, 0% 100%)',
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)',
              duration: 0.92,
              ease: 'power4.out',
              clearProps: 'transform,clipPath',
            },
            0.12
          );
        }

        if (c2) {
          tl.fromTo(
            c2,
            {
              opacity: 0,
              x: -56 * dirSign,
              y: 34,
              rotation: -3.5 * dirSign,
              transformPerspective: 1000,
              rotateY: 10 * dirSign,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotation: 0,
              rotateY: 0,
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.22
          );
        }
      }, sectionRef);
      return () => ctx.revert();
    });

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        cardMotionRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { opacity: 0, y: 34, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              delay: idx * 0.06,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [lang]);

  const handleCardSelect = (id: PackageId, shouldScroll: boolean) => {
    setPulseMap((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    onSelectPackage(id, shouldScroll);
  };

  return (
    <section
      ref={sectionRef}
      id="packages"
      className="relative bg-white pb-20 sm:pb-24 lg:pb-28 pt-0 overflow-hidden"
    >
      {/* Animated SVG Golden Branching Lines fanning from timeline into 3 offer cards */}
      <div aria-hidden="true" className="hidden lg:block mx-auto max-w-6xl px-8">
        <svg
          ref={fanPathsRef}
          viewBox="0 0 1000 96"
          preserveAspectRatio="none"
          className="h-24 w-full"
        >
          <path
            d="M 500 0 C 500 48, 166 28, 166 96"
            fill="none"
            stroke="#F6AC37"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 500 0 L 500 96"
            fill="none"
            stroke="#FEDC0E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M 500 0 C 500 48, 834 28, 834 96"
            fill="none"
            stroke="#2D3E98"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 lg:pt-4">
        <div className="reveal-item max-w-2xl mb-12 sm:mb-14 mx-auto text-center">
          <p className="text-xs sm:text-sm font-bold text-[#085FAF] mb-2">
            {UI_COPY.packages.sectionKicker[lang]}
          </p>
          <h2 className="text-balance text-[clamp(1.75rem,3.6vw,2.9rem)] font-extrabold leading-tight tracking-tight text-[#0C1736]">
            {UI_COPY.packages.sectionTitle[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#0C1736]/72 leading-relaxed">
            {UI_COPY.packages.subtitle[lang]}
          </p>
        </div>

        <div className="packages-grid grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PACKAGES.map((pkg, idx) => {
            const isSelected = selectedPackageId === pkg.id;
            const isFeatured = pkg.featured;

            return (
              <div
                key={pkg.id}
                ref={(el) => {
                  cardMotionRefs.current[idx] = el;
                }}
                className="flex flex-col will-change-transform"
              >
                <article
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => handleCardSelect(pkg.id, false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardSelect(pkg.id, false);
                    }
                  }}
                  className={`flex-1 flex flex-col justify-between rounded-2xl p-7 sm:p-8 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E] ${
                    isSelected
                      ? isFeatured
                        ? 'bg-[#2D3E98] text-white scale-[1.035] z-20 card-gold-selected price-shine ring-2 ring-[#FEDC0E]'
                        : 'bg-[#F5F7FC] text-[#0C1736] scale-[1.035] z-20 card-gold-selected ring-2 ring-[#FEDC0E]'
                      : isFeatured
                      ? 'bg-[#2D3E98]/94 text-white scale-[0.95] opacity-75 hover:opacity-100 hover:scale-[1]'
                      : 'bg-[#F5F7FC] text-[#0C1736] border border-[#E2E7F2] scale-[0.95] opacity-75 hover:opacity-100 hover:scale-[1]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold mb-4">
                      <span
                        className={
                          isFeatured ? 'text-[#FEDC0E]' : 'text-[#085FAF]'
                        }
                      >
                        {isFeatured
                          ? UI_COPY.packages.primaryTag[lang]
                          : `0${idx + 1}. ${UI_COPY.packages.sectionKicker[lang]}`}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 tabular-nums ${
                          isSelected
                            ? isFeatured
                              ? 'text-[#FEDC0E]'
                              : 'text-[#2D3E98]'
                            : isFeatured
                            ? 'text-white/75'
                            : 'text-[#0C1736]/65'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{pkg.duration[lang]}</span>
                      </span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-extrabold leading-snug ${
                        isFeatured ? 'text-white' : 'text-[#0C1736]'
                      }`}
                    >
                      {pkg.title[lang]}
                    </h3>

                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isFeatured ? 'text-white/82' : 'text-[#0C1736]/70'
                      }`}
                    >
                      {pkg.subtitle[lang]}
                    </p>

                    {/* Real Physical Vertical Digit Reels (32,999 / 15,999 / 19,999 DA) */}
                    <div
                      className={`mt-6 pt-6 border-t ${
                        isFeatured ? 'border-white/15' : 'border-[#E2E7F2]'
                      }`}
                    >
                      <DigitReelPrice
                        target={pkg.priceNum}
                        lang={lang}
                        cyclesBase={2}
                        emphasisKey={pulseMap[pkg.id] ?? 0}
                        className={`font-extrabold tracking-tight text-[clamp(2.15rem,3.6vw,2.85rem)] ${
                          isFeatured ? 'text-[#FEDC0E]' : 'text-[#2D3E98]'
                        }`}
                        currencyClassName="text-lg font-bold"
                        variant={isFeatured ? 'gold' : 'royal'}
                      />
                    </div>

                    <ul className="mt-6 space-y-3 text-sm">
                      <li className="flex items-center gap-2.5">
                        {pkg.transportIncluded ? (
                          <Bus
                            className={`h-4 w-4 shrink-0 ${
                              isFeatured ? 'text-[#FEDC0E]' : 'text-[#085FAF]'
                            }`}
                            aria-hidden="true"
                          />
                        ) : (
                          <Building2
                            className="h-4 w-4 shrink-0 text-[#085FAF]"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            isFeatured ? 'text-white/92' : 'text-[#0C1736]/85'
                          }
                        >
                          {pkg.transportIncluded
                            ? UI_COPY.packages.transportYes[lang]
                            : UI_COPY.packages.transportNo[lang]}
                        </span>
                      </li>

                      <li className="flex items-center gap-2.5">
                        <Clock
                          className={`h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#F6AC37]' : 'text-[#085FAF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`tabular-nums ${
                            isFeatured ? 'text-white/92' : 'text-[#0C1736]/85'
                          }`}
                        >
                          {pkg.duration[lang]}
                        </span>
                      </li>

                      <li className="flex items-start gap-2.5">
                        <CalendarDays
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-[#1BA0DD]' : 'text-[#085FAF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`tabular-nums ${
                            isFeatured ? 'text-white/85' : 'text-[#0C1736]/75'
                          }`}
                        >
                          {pkg.dates[lang]}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8">
                    <MagneticButton className="w-full" strength={0.14}>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardSelect(pkg.id, true);
                        }}
                        className={`btn-gold-glow w-full inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 ${
                          isFeatured
                            ? 'bg-[#FEDC0E] text-[#0C1736] hover:bg-[#F6AC37] focus-visible:ring-white'
                            : isSelected
                            ? 'bg-[#FEDC0E] text-[#0C1736] hover:bg-[#F6AC37] focus-visible:ring-[#2D3E98]'
                            : 'bg-[#2D3E98] text-white hover:bg-[#085FAF] focus-visible:ring-[#2D3E98]'
                        }`}
                      >
                        <span>{pkg.cta[lang]}</span>
                        <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </MagneticButton>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <p className="reveal-item mt-10 text-center text-xs sm:text-sm text-[#0C1736]/65">
          {UI_COPY.packages.compareNote[lang]}
        </p>
      </div>
    </section>
  );
}
