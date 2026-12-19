import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, Star } from 'lucide-react';
import { GALLERY_PHOTOS, Lang, UI_COPY } from '../data/content';
import { Lightbox } from './Lightbox';
import { ResponsivePicture } from './ResponsivePicture';

gsap.registerPlugin(ScrollTrigger);

interface HotelGalleryProps {
  lang: Lang;
}

/**
 * SCENE 04 — HOTEL EXPANSION (layered text behind & in front + vertical split curtain)
 * SCENE 05 — PINNED HORIZONTAL SCROLL GALLERY (desktop ScrollTrigger horizontal track;
 *            mobile free natural touch-momentum swipe track!)
 */
export function HotelGallery({ lang }: HotelGalleryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const expandFrameRef = useRef<HTMLButtonElement | null>(null);
  const expandImgRef = useRef<HTMLImageElement | null>(null);
  const backTextRef = useRef<HTMLDivElement | null>(null);
  const frontTextRef = useRef<HTMLDivElement | null>(null);

  const pinWrapRef = useRef<HTMLDivElement | null>(null);
  const hTrackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileRatio, setMobileRatio] = useState(0);
  const [mobileSlide, setMobileSlide] = useState(0);

  const featuredPhoto = GALLERY_PHOTOS[0];
  const filmstripPhotos = GALLERY_PHOTOS.slice(1);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // DESKTOP: Scene 04 vertical split expansion + layered behind/front text
    //          Scene 05 TRUE pinned horizontal scroll sequence controlled by vertical scroll!
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Scene 04: Vertical split-curtain expansion into full-width Majesty Golf facade
        gsap.fromTo(
          expandFrameRef.current,
          { clipPath: 'inset(0% 34% 0% 34% round 36px)', scale: 0.9 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 28px)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: expandFrameRef.current,
              start: 'top 92%',
              end: 'center 48%',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          expandImgRef.current,
          { scale: 1.22 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: expandFrameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // Text BEHIND image glides one direction
        gsap.fromTo(
          backTextRef.current,
          { xPercent: -16 },
          {
            xPercent: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: expandFrameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // Text IN FRONT glides opposite direction
        gsap.fromTo(
          frontTextRef.current,
          { xPercent: lang === 'ar' ? -10 : 10 },
          {
            xPercent: lang === 'ar' ? 4 : -4,
            ease: 'none',
            scrollTrigger: {
              trigger: expandFrameRef.current,
              start: 'top 85%',
              end: 'bottom 30%',
              scrub: true,
            },
          }
        );

        // Scene 05: Pinned Horizontal Filmstrip driven directly by vertical scroll progress!
        const track = hTrackRef.current;
        if (track && pinWrapRef.current) {
          const getDistance = () =>
            Math.max(track.scrollWidth - window.innerWidth + 80, 0);

          const hTween = gsap.to(track, {
            x: () => (lang === 'ar' ? getDistance() : -getDistance()),
            ease: 'none',
            scrollTrigger: {
              trigger: pinWrapRef.current,
              start: 'top top',
              end: () => `+=${Math.max(getDistance() * 1.1, 600)}`,
              pin: true,
              scrub: 0.75,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });

          // Inner photo counter-parallax inside each horizontal card
          track.querySelectorAll<HTMLElement>('[data-h-img]').forEach((img) => {
            gsap.fromTo(
              img,
              { xPercent: -8, scale: 1.14 },
              {
                xPercent: 8,
                scale: 1.04,
                ease: 'none',
                scrollTrigger: {
                  trigger: img,
                  containerAnimation: hTween,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              }
            );
          });
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    // MOBILE/TABLET: Lightweight diagonal mask reveal on hotel entrance (zero pin trap!)
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          expandFrameRef.current,
          { clipPath: 'inset(0% 12% 0% 12% round 24px)', scale: 0.95 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: expandFrameRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [lang]);

  // Mobile horizontal track scroll indicator
  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const handleScroll = () => {
      const max = Math.max(track.scrollWidth - track.clientWidth, 1);
      const ratio = Math.min(1, Math.max(0, Math.abs(track.scrollLeft) / max));
      setMobileRatio(ratio);
      setMobileSlide(Math.round(ratio * (filmstripPhotos.length - 1)));
    };
    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, [filmstripPhotos.length]);

  const scrollMobileBy = (dir: 1 | -1) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const step = track.clientWidth * 0.82;
    track.scrollBy({
      left: lang === 'ar' ? -dir * step : dir * step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="hotel"
      className="relative bg-[#F5F7FC] pt-20 sm:pt-24 lg:pt-28 overflow-x-clip bg-subtle-dots"
    >
      {/* SCENE 04 — Hotel Expansion with text BEHIND & IN FRONT of photograph */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-16 lg:mb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#085FAF] mb-2">
              {UI_COPY.hotel.sectionKicker[lang]}
            </p>
            <h2 className="text-balance text-[clamp(1.85rem,3.8vw,3.1rem)] font-extrabold leading-tight tracking-tight text-[#0C1736]">
              {UI_COPY.hotel.sectionTitle[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#0C1736]/72 leading-relaxed">
              {UI_COPY.hotel.description[lang]}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-0.5 text-[#F6AC37]" aria-label="3 stars">
              <Star className="h-5 w-5 fill-[#F6AC37]" />
              <Star className="h-5 w-5 fill-[#F6AC37]" />
              <Star className="h-5 w-5 fill-[#F6AC37]" />
            </div>
            <span className="text-sm font-bold text-[#0C1736]">
              {UI_COPY.hotel.starsLabel[lang]}
            </span>
          </div>
        </div>

        {/* Layered stage: BACK typography + EXPANDING Majesty photo + FRONT floating caption */}
        <div className="relative">
          {/* Layer 1: Text BEHIND photograph */}
          <div
            ref={backTextRef}
            aria-hidden="true"
            className="hidden md:block pointer-events-none select-none absolute -top-12 start-0 whitespace-nowrap font-display-fr font-bold text-[clamp(4.5rem,14vw,12rem)] leading-none kinetic-bg-type-dark will-change-transform"
          >
            MAJESTY GOLF
          </div>

          {/* Layer 2: Split-curtain expanding Hotel Majesty Golf facade */}
          <button
            ref={expandFrameRef}
            type="button"
            data-cursor="gallery"
            onClick={() => setActiveIndex(0)}
            className="group relative z-10 block w-full aspect-[16/9] sm:aspect-[21/10] overflow-hidden rounded-3xl bg-[#0C1736] text-start shadow-2xl cursor-pointer will-change-[clip-path,transform] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D3E98]"
          >
            <ResponsivePicture
              src={featuredPhoto.src}
              alt={featuredPhoto.alt[lang]}
              sizes="(max-width: 767px) 100vw, 1280px"
              width={1080}
              height={666}
              loading="lazy"
              decoding="async"
              imgRef={expandImgRef}
              className="h-full w-full object-cover object-center will-change-transform"
              fallbackTitle={featuredPhoto.title[lang]}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0C1736]/82 via-[#0C1736]/14 to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute top-5 end-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/92 text-[#0C1736] shadow-md transition-colors group-hover:bg-[#FEDC0E]"
            >
              <Expand className="h-5 w-5" />
            </span>
          </button>

          {/* Layer 3: Text IN FRONT moving at opposing parallax */}
          <div
            ref={frontTextRef}
            className="relative lg:absolute lg:bottom-8 lg:start-8 z-20 mt-4 lg:mt-0 max-w-xl rounded-2xl bg-[#1B276B]/95 lg:bg-[#1B276B]/92 p-5 sm:p-6 text-white shadow-xl border border-[#FEDC0E]/35 will-change-transform"
          >
            <p className="text-xs font-bold tracking-widest text-[#FEDC0E] mb-1">
              01 · HOTEL MAJESTY GOLF ★★★
            </p>
            <h3 className="text-lg sm:text-2xl font-extrabold text-white">
              {featuredPhoto.title[lang]}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-white/85 leading-relaxed">
              {featuredPhoto.caption[lang]}
            </p>
          </div>
        </div>
      </div>

      {/* SCENE 05 (DESKTOP): Pinned Scroll-Controlled Horizontal Gallery */}
      <div
        ref={pinWrapRef}
        className="hidden lg:flex flex-col justify-center min-h-[100svh] w-full overflow-hidden bg-[#0C1736] text-white py-12"
      >
        <div className="mx-auto w-full max-w-7xl px-8 mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#FEDC0E] mb-2">
              {lang === 'ar' ? 'جولة بصرية في ياسمين الحمامات' : 'Galerie panoramique — Yasmine Hammamet'}
            </p>
            <h3 className="text-3xl font-extrabold text-white">
              {lang === 'ar'
                ? 'مرّر لاستكشاف كل زاوية من الوجهة'
                : 'Faites défiler pour parcourir la destination'}
            </h3>
          </div>
          <div className="w-56">
            <div className="h-[3px] w-full rounded-full bg-white/15 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-gradient-to-r from-[#1BA0DD] via-[#FEDC0E] to-[#F6AC37]"
                style={{
                  transform: 'scaleX(0)',
                  transformOrigin: lang === 'ar' ? 'right center' : 'left center',
                }}
              />
            </div>
          </div>
        </div>

        <div
          ref={hTrackRef}
          className="flex gap-8 px-12 will-change-transform items-stretch"
        >
          {filmstripPhotos.map((photo, localIdx) => {
            const globalIdx = localIdx + 1;
            return (
              <button
                key={photo.id}
                type="button"
                data-cursor="gallery"
                onClick={() => setActiveIndex(globalIdx)}
                className="group relative shrink-0 w-[56vw] xl:w-[50vw] aspect-[16/10] overflow-hidden rounded-3xl bg-[#1B276B] text-start shadow-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E]"
              >
                <div
                  data-h-img
                  className="h-full w-[118%] -ms-[9%] will-change-transform"
                >
                  <ResponsivePicture
                    src={photo.src}
                    alt={photo.alt[lang]}
                    sizes="56vw"
                    width={1080}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                    fallbackTitle={photo.title[lang]}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C1736]/86 via-[#0C1736]/12 to-transparent"
                />
                <span className="absolute top-6 start-6 text-xs font-bold tabular-nums tracking-widest text-[#FEDC0E]">
                  0{globalIdx + 1} / 0{GALLERY_PHOTOS.length}
                </span>
                <span className="absolute top-6 end-6 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/92 text-[#0C1736] shadow-md transition-colors group-hover:bg-[#FEDC0E]">
                  <Expand className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <h4 className="text-2xl font-extrabold text-white group-hover:text-[#FEDC0E] transition-colors">
                    {photo.title[lang]}
                  </h4>
                  <p className="mt-1.5 text-sm text-white/85 max-w-xl">
                    {photo.caption[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SCENE 05 (MOBILE / TABLET): Free Natural Touch Horizontal Filmstrip */}
      <div className="lg:hidden bg-[#0C1736] text-white py-14">
        <div className="px-4 sm:px-6 mb-5 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-bold text-[#FEDC0E]">
            {lang === 'ar'
              ? 'اسحب أفقياً لاستكشاف الصور'
              : 'Glissez pour découvrir les photos'}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-bold tabular-nums text-white/80">
              0{mobileSlide + 1} / 0{filmstripPhotos.length}
            </span>
            <button
              type="button"
              onClick={() => scrollMobileBy(-1)}
              aria-label={UI_COPY.lightbox.prev[lang]}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white cursor-pointer"
            >
              {lang === 'ar' ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => scrollMobileBy(1)}
              aria-label={UI_COPY.lightbox.next[lang]}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white cursor-pointer"
            >
              {lang === 'ar' ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          ref={mobileTrackRef}
          className="no-scrollbar flex gap-4 overflow-x-auto overscroll-x-contain px-4 sm:px-6 pb-3"
        >
          {filmstripPhotos.map((photo, localIdx) => {
            const globalIdx = localIdx + 1;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(globalIdx)}
                className="group relative shrink-0 w-[84vw] sm:w-[66vw] aspect-[16/10] overflow-hidden rounded-3xl bg-[#1B276B] text-start shadow-xl cursor-pointer"
              >
                <ResponsivePicture
                  src={photo.src}
                  alt={photo.alt[lang]}
                  sizes="(max-width: 639px) 84vw, 66vw"
                  width={1080}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                  fallbackTitle={photo.title[lang]}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C1736]/86 via-transparent to-transparent"
                />
                <span className="absolute top-4 start-4 text-xs font-bold tabular-nums text-[#FEDC0E]">
                  0{globalIdx + 1}
                </span>
                <span className="absolute top-4 end-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/92 text-[#0C1736]">
                  <Expand className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h4 className="text-base sm:text-lg font-extrabold text-white">
                    {photo.title[lang]}
                  </h4>
                  <p className="mt-1 text-xs text-white/84 line-clamp-2">
                    {photo.caption[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="px-4 sm:px-6 mt-4">
          <div className="h-[3px] w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#FEDC0E] transition-transform duration-150"
              style={{
                width: `${100 / filmstripPhotos.length}%`,
                transform: `translateX(${
                  (lang === 'ar' ? -1 : 1) *
                  mobileRatio *
                  (filmstripPhotos.length - 1) *
                  100
                }%)`,
              }}
            />
          </div>
        </div>
      </div>

      <Lightbox
        photos={GALLERY_PHOTOS}
        currentIndex={activeIndex}
        lang={lang}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
