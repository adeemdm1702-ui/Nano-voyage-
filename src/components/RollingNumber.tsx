import { useEffect, useRef, useState } from 'react';

interface RollingNumberProps {
  value: string;
  className?: string;
  delayMs?: number;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * Vertical rolling odometer digit display for factual dates and durations
 * (07 days, 05 nights, 26 December 2026, 01 January 2027).
 * Never presented as a fake countdown.
 */
export function RollingNumber({
  value,
  className = '',
  delayMs = 0,
}: RollingNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setActive(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      dir="ltr"
      aria-label={value}
      className={`inline-flex items-center tabular-nums leading-none ${className}`}
    >
      {value.split('').map((char, idx) => {
        const isDigit = char >= '0' && char <= '9';
        if (!isDigit) {
          return (
            <span key={`sep-${idx}`} aria-hidden="true">
              {char}
            </span>
          );
        }
        const digitNum = Number(char);
        return (
          <span
            key={`d-${idx}`}
            aria-hidden="true"
            className="inline-block h-[1em] overflow-hidden align-middle"
          >
            <span
              className="flex flex-col transition-transform duration-[1150ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transitionDelay: `${delayMs + idx * 105}ms`,
                transform: active
                  ? `translate3d(0, -${digitNum * 10}%, 0)`
                  : 'translate3d(0, 0%, 0)',
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] leading-[1em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
