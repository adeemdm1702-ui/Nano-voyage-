import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_INFO, Lang, UI_COPY } from '../data/content';
import { MagneticButton } from './MagneticButton';
import { ResponsivePicture } from './ResponsivePicture';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  lang: Lang;
}

/**
 * SCENE 09 — FINAL
 * All decorative golden SVG lines converge symmetrically toward the official NANOU logo,
 * followed by the final WhatsApp booking call to action and official agency info.
 */
export function Footer({ lang }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const convergeSvgRef = useRef<SVGSVGElement | null>(null);
  const haloRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const paths = convergeSvgRef.current?.querySelectorAll('path');
        if (paths && paths.length > 0) {
          paths.forEach((p) => {
            const len = p.getTotalLength();
            gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(p, {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: footerRef.current,
                start: 'top 92%',
                end: 'top 44%',
                scrub: 0.5,
              },
            });
          });
        }

        if (haloRef.current) {
          gsap.fromTo(
            haloRef.current,
            { scale: 0.72, opacity: 0 },
            {
              scale: 1.48,
              opacity: 0.75,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: haloRef.current,
                start: 'top 80%',
                once: true,
              },
              onComplete: () => {
                if (haloRef.current) {
                  gsap.to(haloRef.current, {
                    scale: 1.65,
                    opacity: 0,
                    duration: 0.85,
                    ease: 'power2.out',
                  });
                }
              },
            }
          );
        }
      }, footerRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0C1736] text-white pt-10 pb-10 border-t border-white/10 overflow-hidden"
    >
      {/* Converging Golden Lines Finale directing eye to official NANOU logo */}
      <div aria-hidden="true" className="mx-auto max-w-6xl px-4">
        <svg
          ref={convergeSvgRef}
          viewBox="0 0 1200 110"
          preserveAspectRatio="none"
          className="h-20 sm:h-28 w-full"
        >
          <path
            d="M 40 6 C 280 6, 440 100, 600 104"
            fill="none"
            stroke="#1BA0DD"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M 180 6 C 360 22, 480 96, 600 104"
            fill="none"
            stroke="#F6AC37"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 600 0 L 600 104"
            fill="none"
            stroke="#FEDC0E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 1020 6 C 840 22, 720 96, 600 104"
            fill="none"
            stroke="#F6AC37"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 1160 6 C 920 6, 760 100, 600 104"
            fill="none"
            stroke="#1BA0DD"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Centered Logo Finale + Final WhatsApp CTA */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center pb-14 border-b border-white/10">
        <div className="relative mx-auto flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center mb-6">
          <span
            ref={haloRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-[#FEDC0E] opacity-0 will-change-transform"
          />
          <div className="relative z-10 flex h-full w-full items-center justify-center rounded-3xl bg-white p-2 shadow-xl md:shadow-[0_0_50px_rgba(254,220,14,0.22)] ring-2 ring-[#FEDC0E]/75">
            <ResponsivePicture
              src={AGENCY_INFO.logoSrc}
              alt={AGENCY_INFO.brandName}
              isLogo
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">
          {AGENCY_INFO.brandName}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#FEDC0E]">
          {UI_COPY.footer.tagline[lang]}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton strength={0.2}>
            <a
              href={`https://wa.me/${AGENCY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-glow inline-flex h-13 sm:h-14 items-center justify-center gap-2.5 rounded-xl bg-[#FEDC0E] px-8 text-sm sm:text-base font-bold text-[#0C1736] shadow-xl shadow-[#FEDC0E]/20 transition-all hover:bg-[#F6AC37]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? `احجز الآن عبر واتساب · ${AGENCY_INFO.phoneDisplay}`
                  : `Réserver sur WhatsApp · ${AGENCY_INFO.phoneDisplay}`}
              </span>
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Contact & quick navigation grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-6 space-y-3">
            <h3 className="text-sm font-bold text-[#FEDC0E]">
              {UI_COPY.footer.contact[lang]}
            </h3>
            <div className="space-y-2.5 text-sm text-white/82">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#FEDC0E] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${AGENCY_INFO.phoneIntl}`}
                  dir="ltr"
                  className="font-semibold tabular-nums hover:text-[#FEDC0E] transition-colors"
                >
                  {AGENCY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#F6AC37] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{AGENCY_INFO.address[lang]}</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-6 space-y-3 md:text-end">
            <h3 className="text-sm font-bold text-[#FEDC0E]">
              {UI_COPY.footer.quickLinks[lang]}
            </h3>
            <nav className="flex flex-wrap md:justify-end gap-x-6 gap-y-2 text-sm text-white/75">
              <a href="#offer" className="hover:text-white transition-colors">
                {UI_COPY.nav.offer[lang]}
              </a>
              <a href="#hotel" className="hover:text-white transition-colors">
                {UI_COPY.nav.hotel[lang]}
              </a>
              <a href="#itinerary" className="hover:text-white transition-colors">
                {UI_COPY.nav.itinerary[lang]}
              </a>
              <a href="#packages" className="hover:text-white transition-colors">
                {UI_COPY.nav.packages[lang]}
              </a>
              <a href="#booking" className="hover:text-white transition-colors">
                {UI_COPY.nav.bookNow[lang]}
              </a>
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>{UI_COPY.footer.rights[lang]}</p>
          <p className="tabular-nums">{AGENCY_INFO.dates[lang]}</p>
        </div>
      </div>
    </footer>
  );
}
