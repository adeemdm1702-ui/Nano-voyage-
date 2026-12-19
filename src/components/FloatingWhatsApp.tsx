import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Lang } from '../data/content';

interface FloatingWhatsAppProps {
  lang: Lang;
  onClick: () => void;
}

/**
 * Compact touch-friendly floating booking shortcut (48px mobile footprint).
 * Automatically hides while the user is already inside the booking section
 * so it never overlaps form fields or submit buttons.
 */
export function FloatingWhatsApp({ lang, onClick }: FloatingWhatsAppProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const bookingEl = document.getElementById('booking');
    let pastHero = window.scrollY > 420;
    let inBooking = false;

    const sync = () => {
      setVisible(pastHero && !inBooking);
    };

    const onScroll = () => {
      pastHero = window.scrollY > 420;
      sync();
    };

    let observer: IntersectionObserver | undefined;
    if (bookingEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inBooking = entries.some((e) => e.isIntersecting);
          sync();
        },
        { threshold: 0.1 }
      );
      observer.observe(bookingEl);
    }

    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        lang === 'ar'
          ? 'الانتقال إلى نموذج الحجز عبر واتساب'
          : 'Aller au formulaire WhatsApp'
      }
      className={`fixed bottom-4 end-4 z-40 inline-flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full bg-[#2D3E98] px-3 sm:px-5 text-white shadow-xl ring-2 ring-[#FEDC0E] transition-all duration-300 cursor-pointer hover:bg-[#085FAF] focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <MessageCircle className="h-5 w-5 text-[#FEDC0E] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-bold whitespace-nowrap">
        {lang === 'ar' ? 'احجز عبر واتساب' : 'Réserver'}
      </span>
    </button>
  );
}
