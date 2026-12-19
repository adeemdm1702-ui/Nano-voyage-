import { FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ExternalLink,
  Info,
} from 'lucide-react';
import {
  AGENCY_INFO,
  DEPARTURE_OPTIONS,
  Lang,
  PACKAGES,
  PackageId,
  UI_COPY,
} from '../data/content';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export interface BookingFormState {
  fullName: string;
  phone: string;
  travelers: number;
  packageId: PackageId;
  departureId: string;
  notes: string;
}

interface BookingSectionProps {
  lang: Lang;
  form: BookingFormState;
  onChangeForm: (patch: Partial<BookingFormState>) => void;
}

interface ValidationErrors {
  fullName?: string;
  phone?: string;
  travelers?: string;
  packageId?: string;
  departureId?: string;
}

/**
 * SCENE 08 — BOOKING
 * A diagonal split-screen curtain slices cleanly from white into deep royal blue,
 * while the frosted glass booking card tilts in from perspective and the direct
 * agency contact column slides symmetrically from the opposite edge.
 */
export function BookingSection({ lang, form, onChangeForm }: BookingSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const curtainWedgeRef = useRef<HTMLDivElement | null>(null);
  const glassCardRef = useRef<HTMLDivElement | null>(null);
  const sideCardRef = useRef<HTMLDivElement | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isPrepared, setIsPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Diagonal curtain wedge opens downward cleanly into the deep royal scene
        if (curtainWedgeRef.current) {
          gsap.fromTo(
            curtainWedgeRef.current,
            { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 38%)' },
            {
              clipPath: 'polygon(0 0, 100% 0, 100% 18%, 0 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 95%',
                end: 'top 35%',
                scrub: 0.6,
              },
            }
          );
        }

        gsap.fromTo(
          bgLayerRef.current,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              end: 'top 25%',
              scrub: 0.5,
            },
          }
        );

        const dirSign = lang === 'ar' ? 1 : -1;

        gsap.fromTo(
          glassCardRef.current,
          {
            y: 54,
            scale: 0.95,
            opacity: 0.45,
            transformPerspective: 1200,
            rotateX: 8,
            transformOrigin: 'center bottom',
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );

        if (sideCardRef.current) {
          gsap.fromTo(
            sideCardRef.current,
            {
              x: -44 * dirSign,
              y: 28,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.85,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 72%',
                once: true,
              },
            }
          );
        }
      }, sectionRef);
      return () => ctx.revert();
    });

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (glassCardRef.current) {
          gsap.fromTo(
            glassCardRef.current,
            { y: 32, opacity: 0.6 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: glassCardRef.current,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
        if (sideCardRef.current) {
          gsap.fromTo(
            sideCardRef.current,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: sideCardRef.current,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [lang]);

  const selectedPackage =
    PACKAGES.find((p) => p.id === form.packageId) ?? PACKAGES[0];
  const selectedDeparture =
    DEPARTURE_OPTIONS.find((d) => d.id === form.departureId) ??
    DEPARTURE_OPTIONS[0];

  const validate = (): boolean => {
    const next: ValidationErrors = {};
    const trimmedName = form.fullName.trim();
    const digitsOnly = form.phone.replace(/[\s\-().+]/g, '');

    if (trimmedName.length < 3) {
      next.fullName = UI_COPY.booking.errors.fullName[lang];
    }

    if (!/^\d{8,15}$/.test(digitsOnly)) {
      next.phone = UI_COPY.booking.errors.phone[lang];
    }

    if (!Number.isFinite(form.travelers) || form.travelers < 1 || form.travelers > 20) {
      next.travelers = UI_COPY.booking.errors.travelers[lang];
    }

    if (!PACKAGES.some((p) => p.id === form.packageId)) {
      next.packageId = UI_COPY.booking.errors.package[lang];
    }

    if (!DEPARTURE_OPTIONS.some((d) => d.id === form.departureId)) {
      next.departureId = UI_COPY.booking.errors.departure[lang];
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildWhatsAppMessage = (): string => {
    const notesText = form.notes.trim();
    if (lang === 'ar') {
      const lines = [
        'مرحباً وكالة NANOU VOYAGE & TOURISME،',
        'أرغب في تقديم طلب حجز لرحلة ياسمين الحمامات – تونس (فندق Majesty Golf 3 نجوم).',
        '',
        `الاسم واللقب: ${form.fullName.trim()}`,
        `رقم الهاتف: ${form.phone.trim()}`,
        `عدد المسافرين: ${form.travelers}`,
        `العرض المختار: ${selectedPackage.title.ar} — ${selectedPackage.duration.ar}`,
        `السعر المعلن: ${selectedPackage.priceFormattedAr}`,
        `مكان الانطلاق: ${selectedDeparture.label.ar}`,
      ];
      if (notesText) {
        lines.push(`ملاحظات: ${notesText}`);
      }
      lines.push('');
      lines.push('التواريخ: انطلاق 26 ديسمبر 2026 — عودة 01 جانفي 2027');
      lines.push('يرجى التواصل معي لتأكيد الحجز والتفاصيل النهائية. شكراً.');
      return lines.join('\n');
    }

    const lines = [
      'Bonjour NANOU VOYAGE & TOURISME,',
      "Je souhaite effectuer une demande de réservation pour Yasmine Hammamet – Tunisie (Hôtel Majesty Golf 3★).",
      '',
      `Nom et prénom : ${form.fullName.trim()}`,
      `Téléphone : ${form.phone.trim()}`,
      `Nombre de voyageurs : ${form.travelers}`,
      `Formule choisie : ${selectedPackage.title.fr} — ${selectedPackage.duration.fr}`,
      `Tarif affiché : ${selectedPackage.priceFormattedFr}`,
      `Lieu de départ : ${selectedDeparture.label.fr}`,
    ];
    if (notesText) {
      lines.push(`Remarques : ${notesText}`);
    }
    lines.push('');
    lines.push('Dates : Départ le 26 décembre 2026 — Retour le 01 janvier 2027');
    lines.push('Merci de me contacter pour confirmer la disponibilité et finaliser la réservation.');
    return lines.join('\n');
  };

  const submittedMessage = isPrepared ? buildWhatsAppMessage() : null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setIsPrepared(false);
      return;
    }
    setIsPrepared(true);
    setCopied(false);
  };

  const waUrl = submittedMessage
    ? `https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(submittedMessage)}`
    : `https://wa.me/${AGENCY_INFO.whatsappNumber}`;

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handlePackageChange = (newId: PackageId) => {
    const pkg = PACKAGES.find((p) => p.id === newId);
    const patch: Partial<BookingFormState> = { packageId: newId };
    if (pkg && !pkg.transportIncluded) {
      patch.departureId = 'direct';
    } else if (pkg && pkg.transportIncluded && form.departureId === 'direct') {
      patch.departureId = 'annaba';
    }
    onChangeForm(patch);
    if (errors.packageId) setErrors((prev) => ({ ...prev, packageId: undefined }));
  };

  const adjustTravelers = (delta: number) => {
    const next = Math.min(20, Math.max(1, form.travelers + delta));
    onChangeForm({ travelers: next });
    if (errors.travelers) setErrors((prev) => ({ ...prev, travelers: undefined }));
  };

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative bg-[#1B276B] text-white pt-28 sm:pt-32 lg:pt-36 pb-24 sm:pb-28 lg:pb-32 overflow-hidden"
    >
      {/* Diagonal split-screen curtain top seam slicing white into deep royal blue */}
      <div
        ref={curtainWedgeRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-20 sm:h-28 bg-white z-[2]"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 18%, 0 0%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#1BA0DD] via-[#FEDC0E] to-[#F6AC37] z-[3]"
      />

      {/* Gradual deep-blue background layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(27,160,221,0.22)_0%,rgba(45,62,152,0.85)_42%,rgba(12,23,54,1)_100%)]"
      />

      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -bottom-24 start-12 h-80 w-80 rounded-full bg-[#FEDC0E]/16 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-item max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-bold text-[#FEDC0E] mb-2">
            {UI_COPY.booking.sectionKicker[lang]}
          </p>
          <h2 className="text-balance text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold leading-tight tracking-tight text-white">
            {UI_COPY.booking.sectionTitle[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
            {UI_COPY.booking.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Layered frosted glass-like booking interface (solid crisp white on mobile for 60fps) */}
          <div
            ref={glassCardRef}
            className="lg:col-span-7 rounded-3xl border border-white/25 bg-white md:bg-white/95 md:backdrop-blur-xl p-6 sm:p-8 lg:p-10 text-[#0C1736] shadow-xl md:shadow-[0_28px_80px_rgba(0,0,0,0.38)] will-change-transform"
          >
            {submittedMessage ? (
              <div className="space-y-6 animate-modal-fade">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2D3E98] text-[#FEDC0E]">
                    <Check className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0C1736]">
                      {UI_COPY.booking.readyTitle[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-[#0C1736]/75 leading-relaxed">
                      {UI_COPY.booking.readySubtitle[lang]}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F5F7FC] border border-[#E2E7F2] p-4 sm:p-5">
                  <pre className="whitespace-pre-wrap break-words text-xs sm:text-sm leading-relaxed text-[#0C1736] font-inherit">
                    {submittedMessage}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <MagneticButton className="flex-1" strength={0.14}>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-glow w-full inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#2D3E98] px-6 text-sm sm:text-base font-bold text-white shadow-md transition-all hover:bg-[#085FAF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E]"
                    >
                      <MessageCircle className="h-5 w-5 text-[#FEDC0E]" aria-hidden="true" />
                      <span>{UI_COPY.booking.openWhatsAppBtn[lang]}</span>
                      <ExternalLink className="h-4 w-4 opacity-80" aria-hidden="true" />
                    </a>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-[#D5DCEB] bg-white px-5 text-sm font-semibold text-[#0C1736] hover:bg-[#F5F7FC] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#085FAF]" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#0C1736]/70" />
                    )}
                    <span>
                      {copied
                        ? UI_COPY.booking.copiedBtn[lang]
                        : UI_COPY.booking.copyBtn[lang]}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPrepared(false)}
                  className="text-sm font-semibold text-[#085FAF] hover:text-[#2D3E98] underline underline-offset-4 cursor-pointer"
                >
                  {UI_COPY.booking.editBtn[lang]}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#0C1736]"
                    >
                      {UI_COPY.booking.fields.fullName[lang]}
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        onChangeForm({ fullName: e.target.value });
                        if (errors.fullName)
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder={UI_COPY.booking.fields.fullNamePlaceholder[lang]}
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full h-12 rounded-xl border px-4 text-sm text-[#0C1736] placeholder:text-[#0C1736]/40 bg-white transition-colors focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-600 focus:ring-red-200'
                          : 'border-[#D5DCEB] focus:border-[#2D3E98] focus:ring-[#2D3E98]/15'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#0C1736]"
                    >
                      {UI_COPY.booking.fields.phone[lang]}
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) => {
                        onChangeForm({ phone: e.target.value });
                        if (errors.phone)
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={UI_COPY.booking.fields.phonePlaceholder[lang]}
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full h-12 rounded-xl border px-4 text-sm tabular-nums text-[#0C1736] placeholder:text-[#0C1736]/40 bg-white transition-colors focus:outline-none focus:ring-2 ${
                        lang === 'ar' ? 'text-end' : 'text-start'
                      } ${
                        errors.phone
                          ? 'border-red-600 focus:ring-red-200'
                          : 'border-[#D5DCEB] focus:border-[#2D3E98] focus:ring-[#2D3E98]/15'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="packageId"
                    className="block text-sm font-semibold text-[#0C1736]"
                  >
                    {UI_COPY.booking.fields.package[lang]}
                  </label>
                  <select
                    id="packageId"
                    value={form.packageId}
                    onChange={(e) => handlePackageChange(e.target.value as PackageId)}
                    className="w-full h-12 rounded-xl border border-[#D5DCEB] bg-white px-4 text-sm font-medium text-[#0C1736] focus:border-[#2D3E98] focus:outline-none focus:ring-2 focus:ring-[#2D3E98]/15"
                  >
                    {PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.title[lang]} — {pkg.duration[lang]} —{' '}
                        {lang === 'ar' ? pkg.priceFormattedAr : pkg.priceFormattedFr}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="departureId"
                      className="block text-sm font-semibold text-[#0C1736]"
                    >
                      {UI_COPY.booking.fields.departure[lang]}
                    </label>
                    <select
                      id="departureId"
                      value={form.departureId}
                      onChange={(e) => {
                        onChangeForm({ departureId: e.target.value });
                        if (errors.departureId)
                          setErrors((prev) => ({ ...prev, departureId: undefined }));
                      }}
                      className="w-full h-12 rounded-xl border border-[#D5DCEB] bg-white px-4 text-sm text-[#0C1736] focus:border-[#2D3E98] focus:outline-none focus:ring-2 focus:ring-[#2D3E98]/15"
                    >
                      {DEPARTURE_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="travelers"
                      className="block text-sm font-semibold text-[#0C1736]"
                    >
                      {UI_COPY.booking.fields.travelers[lang]}
                    </label>
                    <div className="flex h-12 items-center rounded-xl border border-[#D5DCEB] bg-white overflow-hidden focus-within:border-[#2D3E98] focus-within:ring-2 focus-within:ring-[#2D3E98]/15">
                      <button
                        type="button"
                        onClick={() => adjustTravelers(-1)}
                        disabled={form.travelers <= 1}
                        aria-label={lang === 'ar' ? 'إنقاص العدد' : 'Diminuer'}
                        className="flex h-full w-12 items-center justify-center text-[#2D3E98] hover:bg-[#F5F7FC] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        id="travelers"
                        type="number"
                        min={1}
                        max={20}
                        value={form.travelers}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          onChangeForm({ travelers: Number.isNaN(val) ? 1 : val });
                          if (errors.travelers)
                            setErrors((prev) => ({ ...prev, travelers: undefined }));
                        }}
                        className="h-full flex-1 bg-transparent text-center text-sm font-bold tabular-nums text-[#0C1736] focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => adjustTravelers(1)}
                        disabled={form.travelers >= 20}
                        aria-label={lang === 'ar' ? 'زيادة العدد' : 'Augmenter'}
                        className="flex h-full w-12 items-center justify-center text-[#2D3E98] hover:bg-[#F5F7FC] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    {errors.travelers && (
                      <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.travelers}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="notes"
                    className="block text-sm font-semibold text-[#0C1736]"
                  >
                    {UI_COPY.booking.fields.notes[lang]}
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => onChangeForm({ notes: e.target.value })}
                    placeholder={UI_COPY.booking.fields.notesPlaceholder[lang]}
                    className="w-full rounded-xl border border-[#D5DCEB] bg-white p-4 text-sm text-[#0C1736] placeholder:text-[#0C1736]/40 focus:border-[#2D3E98] focus:outline-none focus:ring-2 focus:ring-[#2D3E98]/15 resize-y"
                  />
                </div>

                <MagneticButton className="w-full" strength={0.14}>
                  <button
                    type="submit"
                    className="btn-gold-glow w-full inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-[#2D3E98] px-6 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#2D3E98]/22 transition-all hover:bg-[#085FAF] active:scale-[0.99] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEDC0E]"
                  >
                    <MessageCircle className="h-5 w-5 text-[#FEDC0E]" aria-hidden="true" />
                    <span>{UI_COPY.booking.submitBtn[lang]}</span>
                  </button>
                </MagneticButton>
              </form>
            )}
          </div>

          {/* Direct agency info glass card + transparent confirmation notice */}
          <div ref={sideCardRef} className="lg:col-span-5 space-y-6 will-change-transform">
            <div className="price-shine rounded-3xl border border-white/20 bg-white/10 backdrop-blur-lg p-6 sm:p-8 shadow-2xl">
              <h3 className="text-lg font-extrabold text-[#FEDC0E] mb-5">
                {UI_COPY.booking.agencyDirectTitle[lang]}
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#FEDC0E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-white/70 text-xs mb-1">
                      {UI_COPY.booking.phoneLabel[lang]}
                    </p>
                    <a
                      href={`tel:${AGENCY_INFO.phoneIntl}`}
                      dir="ltr"
                      className="text-2xl font-extrabold tabular-nums text-white hover:text-[#FEDC0E] transition-colors inline-block"
                    >
                      {AGENCY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/15 pt-5">
                  <MapPin className="h-5 w-5 text-[#F6AC37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-white/70 text-xs mb-1">
                      {UI_COPY.booking.addressLabel[lang]}
                    </p>
                    <p className="text-white/95 leading-relaxed">
                      {AGENCY_INFO.address[lang]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${AGENCY_INFO.phoneIntl}`}
                  className="btn-gold-glow flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FEDC0E] px-4 text-sm font-bold text-[#0C1736] hover:bg-[#F6AC37] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.booking.directCallBtn[lang]}</span>
                </a>
                <a
                  href={`https://wa.me/${AGENCY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/18 bg-white/8 backdrop-blur-md p-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-[#FEDC0E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {UI_COPY.booking.disclaimerTitle[lang]}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                    {UI_COPY.booking.disclaimerBody[lang]}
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
