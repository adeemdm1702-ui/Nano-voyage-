import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto, Lang, UI_COPY } from '../data/content';
import { ResponsivePicture } from './ResponsivePicture';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  lang,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const step = lang === 'ar' ? -1 : 1;
        onChangeIndex((currentIndex + step + photos.length) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        const step = lang === 'ar' ? 1 : -1;
        onChangeIndex((currentIndex + step + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, lang, photos.length, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;

  const photo = photos[currentIndex];
  const goPrev = () =>
    onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  const goNext = () => onChangeIndex((currentIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title[lang]}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0C1736]/96 md:backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-fade relative flex w-full max-w-5xl flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-white">
          <p className="text-xs sm:text-sm font-bold tabular-nums text-[#FEDC0E]">
            0{currentIndex + 1} / 0{photos.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.lightbox.close[lang]}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/12 text-white transition-colors hover:bg-[#FEDC0E] hover:text-[#0C1736] hover:border-[#FEDC0E] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#0C1736] shadow-2xl min-h-[36vh]">
          <ResponsivePicture
            key={photo.id}
            src={photo.src}
            alt={photo.alt[lang]}
            sizes="100vw"
            loading="eager"
            decoding="async"
            pictureClassName="flex items-center justify-center w-full"
            className="animate-modal-fade max-h-[66vh] w-auto max-w-full object-contain"
            fallbackTitle={photo.title[lang]}
          />

          <button
            type="button"
            onClick={lang === 'ar' ? goNext : goPrev}
            aria-label={lang === 'ar' ? UI_COPY.lightbox.next[lang] : UI_COPY.lightbox.prev[lang]}
            className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#0C1736]/80 text-white border border-white/25 transition-all hover:bg-[#FEDC0E] hover:text-[#0C1736] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E]"
          >
            {lang === 'ar' ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>

          <button
            type="button"
            onClick={lang === 'ar' ? goPrev : goNext}
            aria-label={lang === 'ar' ? UI_COPY.lightbox.prev[lang] : UI_COPY.lightbox.next[lang]}
            className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#0C1736]/80 text-white border border-white/25 transition-all hover:bg-[#FEDC0E] hover:text-[#0C1736] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E]"
          >
            {lang === 'ar' ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </button>
        </div>

        <div key={`cap-${photo.id}`} className="animate-modal-fade text-center text-white space-y-1 px-2">
          <h3 className="text-base sm:text-xl font-bold text-[#FEDC0E]">
            {photo.title[lang]}
          </h3>
          <p className="text-xs sm:text-sm text-white/82 max-w-2xl mx-auto">
            {photo.caption[lang]}
          </p>
        </div>
      </div>
    </div>
  );
}
