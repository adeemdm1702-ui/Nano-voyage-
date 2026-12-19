import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AGENCY_INFO, Lang, UI_COPY } from '../data/content';
import { usePageScrollProgress } from '../hooks/useScrollProgress';
import { MagneticButton } from './MagneticButton';
import { ResponsivePicture } from './ResponsivePicture';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onBookClick: () => void;
}

export function Navbar({ lang, onToggleLang, onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pageProgress = usePageScrollProgress();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    { href: '#offer', label: UI_COPY.nav.offer[lang] },
    { href: '#hotel', label: UI_COPY.nav.hotel[lang] },
    { href: '#itinerary', label: UI_COPY.nav.itinerary[lang] },
    { href: '#packages', label: UI_COPY.nav.packages[lang] },
  ];

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/98 md:bg-white/95 md:backdrop-blur-md text-[#0C1736] shadow-sm border-b border-[#E2E7F2]'
          : 'bg-[#0C1736]/60 md:bg-[#0C1736]/32 md:backdrop-blur-sm text-white border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px]">
        {/* Zone 1: Authentic untouched logo + single-line brand wordmark */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="flex items-center gap-2.5 sm:gap-3 min-h-[44px] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E] rounded-lg"
          aria-label={AGENCY_INFO.brandName}
        >
          <span className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-black/5 overflow-hidden">
            <ResponsivePicture
              src={AGENCY_INFO.logoSrc}
              alt={AGENCY_INFO.brandName}
              isLogo
              width={48}
              height={48}
              loading="eager"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </span>
          <span
            className={`text-sm sm:text-base font-extrabold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-300 ${
              scrolled || menuOpen ? 'text-[#2D3E98]' : 'text-white'
            }`}
          >
            {AGENCY_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E] rounded ${
                scrolled
                  ? 'text-[#0C1736]/80 hover:text-[#2D3E98]'
                  : 'text-white/90 hover:text-[#FEDC0E]'
              } after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#FEDC0E] after:transition-transform after:duration-300 hover:after:scale-x-100`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + Primary booking CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={UI_COPY.nav.switchLangAria[lang]}
            className={`inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-lg px-3 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E] ${
              scrolled || menuOpen
                ? 'border border-[#D5DCEB] bg-[#F5F7FC] text-[#2D3E98] hover:bg-[#2D3E98] hover:text-white hover:border-[#2D3E98]'
                : 'border border-white/30 bg-white/12 text-white hover:bg-white/22'
            }`}
          >
            <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.nav.switchLang[lang]}</span>
          </button>

          <MagneticButton className="hidden sm:inline-block" strength={0.18}>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="btn-gold-glow inline-flex h-11 items-center justify-center rounded-lg bg-[#FEDC0E] px-5 text-sm font-bold text-[#0C1736] whitespace-nowrap shrink-0 shadow-sm transition-colors duration-200 hover:bg-[#F6AC37] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {UI_COPY.nav.bookNow[lang]}
            </button>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? UI_COPY.nav.menuClose[lang] : UI_COPY.nav.menuOpen[lang]
            }
            className={`inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E] ${
              scrolled || menuOpen
                ? 'text-[#0C1736] hover:bg-[#F5F7FC]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-driven golden progress indicator line */}
      <div
        aria-hidden="true"
        className={`h-[2.5px] w-full origin-start bg-gradient-to-r from-[#FEDC0E] via-[#F6AC37] to-[#1BA0DD] transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-45'
        }`}
        style={{
          transform: `scaleX(${pageProgress})`,
          transformOrigin: lang === 'ar' ? 'right center' : 'left center',
        }}
      />

      {/* Mobile navigation drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen
            ? 'max-h-96 opacity-100 border-t border-[#E2E7F2]'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label={lang === 'ar' ? 'قائمة الهاتف' : 'Menu mobile'}
          className="bg-white px-4 py-4 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="flex items-center h-11 px-3 rounded-lg text-sm font-semibold text-[#0C1736] hover:bg-[#F5F7FC] hover:text-[#2D3E98] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookClick();
            }}
            className="mt-2 flex items-center justify-center h-12 rounded-lg bg-[#2D3E98] text-sm font-bold text-white hover:bg-[#085FAF] transition-colors cursor-pointer"
          >
            {UI_COPY.nav.bookNow[lang]}
          </button>
        </nav>
      </div>
    </header>
  );
}
