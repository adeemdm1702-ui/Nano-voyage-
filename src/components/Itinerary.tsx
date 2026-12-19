import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bus, CalendarDays, MapPin, Navigation } from 'lucide-react';
import { Lang, TIMELINE_STEPS, UI_COPY } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface ItineraryProps {
  lang: Lang;
}

/**
 * SCENE 06 — TRAVEL DETAILS
 * An animated SVG golden route curve morphs across the top seam and drives
 * the vertical golden timeline spine, while each milestone arrives with an
 * alternating 3D perspective tilt-slide (no generic fades).
 */
export function Itinerary({ lang }: ItineraryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgPathRef = useRef<SVGPathElement | null>(null);
  const spineRef = useRef<HTMLSpanElement | null>(null);
  const stepIcons = [Bus, Navigation, MapPin, CalendarDays];

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Shared SVG route draw + vertical golden spine scrub on all motion-enabled viewports
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const path = svgPathRef.current;
        if (path) {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 86%',
              end: 'top 30%',
              scrub: 0.5,
            },
          });
        }

        if (spineRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.timeline-list',
                start: 'top 78%',
                end: 'bottom 68%',
                scrub: 0.5,
              },
            }
          );
        }
      }, sectionRef);
      return () => ctx.revert();
    });

    // Desktop/Tablet alternating perspective tilt-slide choreography
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.timeline-step-card');
        cards.forEach((card, idx) => {
          const fromDir = idx % 2 === 0 ? 1 : -1;
          const xOffset = 38 * fromDir * (lang === 'ar' ? 1 : -1);
          gsap.fromTo(
            card,
            {
              opacity: 0,
              x: xOffset,
              y: 18,
              rotateX: 12,
              transformPerspective: 900,
              transformOrigin: 'center top',
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotateX: 0,
              duration: 0.78,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      }, sectionRef);
      return () => ctx.revert();
    });

    // Mobile lightweight crisp slide-in (single transform layer, 60fps safe)
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.timeline-step-card');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 24, x: lang === 'ar' ? 16 : -16 },
            {
              opacity: 1,
              y: 0,
              x: 0,
              duration: 0.62,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: card,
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

  return (
    <section
      ref={sectionRef}
      id="itinerary"
      className="relative bg-[#1B276B] text-white pt-10 pb-20 sm:pb-24 lg:pb-28 overflow-hidden"
    >
      {/* Animated Golden SVG Path sweeping across top seam and dropping into timeline */}
      <div aria-hidden="true" className="w-full overflow-hidden mb-10 sm:mb-14">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="h-16 sm:h-24 w-full"
        >
          <path
            ref={svgPathRef}
            d="M 0 16 C 320 16, 480 96, 720 96 C 960 96, 1120 16, 1440 16"
            fill="none"
            stroke="url(#nanou-gold-path)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="nanou-gold-path" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1BA0DD" />
              <stop offset="48%" stopColor="#FEDC0E" />
              <stop offset="100%" stopColor="#F6AC37" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Subtle atmospheric glows (desktop/tablet only) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -top-10 start-1/4 h-72 w-72 rounded-full bg-[#1BA0DD]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute bottom-0 end-1/4 h-72 w-72 rounded-full bg-[#FEDC0E]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item max-w-2xl mb-14 sm:mb-16">
          <p className="text-xs sm:text-sm font-bold text-[#FEDC0E] mb-2">
            {UI_COPY.itinerary.sectionKicker[lang]}
          </p>
          <h2 className="text-balance text-[clamp(1.75rem,3.6vw,2.9rem)] font-extrabold leading-tight tracking-tight text-white">
            {UI_COPY.itinerary.sectionTitle[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/78 leading-relaxed">
            {UI_COPY.itinerary.subtitle[lang]}
          </p>
        </div>

        <ol className="timeline-list relative space-y-6 sm:space-y-8">
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 start-6 sm:start-7 w-[2px] bg-white/15"
          />
          <span
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-6 bottom-6 start-6 sm:start-7 w-[2px] origin-top bg-gradient-to-b from-[#FEDC0E] via-[#F6AC37] to-[#1BA0DD] shadow-[0_0_16px_rgba(254,220,14,0.75)] will-change-transform"
          />

          {TIMELINE_STEPS.map((step, index) => {
            const Icon = stepIcons[index] ?? MapPin;
            return (
              <li
                key={step.id}
                className="timeline-step-card relative ps-16 sm:ps-20 will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className={`absolute start-0 top-1 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border shadow-lg transition-transform duration-300 hover:scale-110 ${
                    step.highlight
                      ? 'bg-[#FEDC0E] border-[#FEDC0E] text-[#0C1736]'
                      : 'bg-[#2D3E98] border-white/30 text-white'
                  }`}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>

                <div className="rounded-2xl border border-white/15 bg-white/8 backdrop-blur-sm p-5 sm:p-7 transition-all duration-300 hover:bg-white/12 hover:border-[#FEDC0E]/50">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs sm:text-sm font-bold tabular-nums ${
                        step.highlight ? 'text-[#FEDC0E]' : 'text-[#1BA0DD]'
                      }`}
                    >
                      {step.dateLabel[lang]}
                    </span>
                    <span className="text-xs text-white/55 tabular-nums">
                      0{index + 1} / 0{TIMELINE_STEPS.length}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {step.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-white/82 leading-relaxed">
                    {step.description[lang]}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="reveal-item mt-10 text-xs sm:text-sm text-white/75 border-t border-white/15 pt-6 leading-relaxed">
          {UI_COPY.itinerary.note[lang]}
        </p>
      </div>
    </section>
  );
}
