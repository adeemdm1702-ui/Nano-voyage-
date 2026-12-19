import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lang, PackageId } from './data/content';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useMotionProfile } from './hooks/useMotionProfile';
import { IntroSequence } from './components/IntroSequence';
import { CinematicCursor } from './components/CinematicCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MainOffer } from './components/MainOffer';
import { HotelGallery } from './components/HotelGallery';
import { Itinerary } from './components/Itinerary';
import { Packages } from './components/Packages';
import { BookingFormState, BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [introDone, setIntroDone] = useState(false);
  const [langMorph, setLangMorph] = useState(false);
  const morphTimerRef = useRef<number | null>(null);

  // Persistent booking state across AR <-> FR toggles
  const [bookingForm, setBookingForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    travelers: 2,
    packageId: 'transport-stay-7d',
    departureId: 'annaba',
    notes: '',
  });

  useScrollReveal();
  useMotionProfile();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'NANOU VOYAGE & TOURISME — ياسمين الحمامات 2026/2027'
        : 'NANOU VOYAGE & TOURISME — Yasmine Hammamet 2026/2027';
  }, [lang]);

  useEffect(() => {
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => {
      window.clearTimeout(refreshId);
    };
  }, [introDone, lang]);

  useEffect(() => {
    return () => {
      if (morphTimerRef.current !== null) {
        window.clearTimeout(morphTimerRef.current);
      }
    };
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'fr' : 'ar'));
    setLangMorph(true);
    if (morphTimerRef.current !== null) {
      window.clearTimeout(morphTimerRef.current);
    }
    morphTimerRef.current = window.setTimeout(() => {
      setLangMorph(false);
      morphTimerRef.current = null;
    }, 380);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPackage = useCallback(
    (packageId: PackageId, scrollToBooking = true) => {
      setBookingForm((prev) => {
        const isStayOnly = packageId !== 'transport-stay-7d';
        return {
          ...prev,
          packageId,
          departureId: isStayOnly
            ? 'direct'
            : prev.departureId === 'direct'
            ? 'annaba'
            : prev.departureId,
        };
      });
      if (scrollToBooking) {
        scrollToSection('booking');
      }
    },
    [scrollToSection]
  );

  const handleBookMainOffer = useCallback(() => {
    handleSelectPackage('transport-stay-7d', true);
  }, [handleSelectPackage]);

  const handleChangeBookingForm = useCallback(
    (patch: Partial<BookingFormState>) => {
      setBookingForm((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#0C1736]">
      {/* SCENE 01 — INTRO */}
      <IntroSequence lang={lang} onComplete={handleIntroComplete} />
      <CinematicCursor lang={lang} />

      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        onBookClick={() => scrollToSection('booking')}
      />

      <main className={langMorph ? 'lang-morph' : ''}>
        {/* SCENE 02 — DESTINATION */}
        <Hero
          lang={lang}
          introDone={introDone}
          onDiscoverClick={() => scrollToSection('offer')}
          onBookMainOffer={handleBookMainOffer}
        />

        {/* SCENE 03 — MAIN OFFER */}
        <MainOffer lang={lang} onBookMainOffer={handleBookMainOffer} />

        {/* SCENE 04 & 05 — HOTEL EXPANSION & HORIZONTAL GALLERY */}
        <HotelGallery lang={lang} />

        {/* SCENE 06 — TRAVEL DETAILS (SVG curved path -> Timeline) */}
        <Itinerary lang={lang} />

        {/* SCENE 07 — ACCOMMODATION OPTIONS (SVG branching lines -> 3 Interactive Cards) */}
        <Packages
          lang={lang}
          selectedPackageId={bookingForm.packageId}
          onSelectPackage={handleSelectPackage}
        />

        {/* SCENE 08 — BOOKING (Deep blue layered glass interface) */}
        <BookingSection
          lang={lang}
          form={bookingForm}
          onChangeForm={handleChangeBookingForm}
        />
      </main>

      {/* SCENE 09 — FINAL (Converging golden lines -> NANOU Logo + Final CTA) */}
      <Footer lang={lang} />

      <FloatingWhatsApp
        lang={lang}
        onClick={() => scrollToSection('booking')}
      />
    </div>
  );
}
