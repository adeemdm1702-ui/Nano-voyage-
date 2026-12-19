interface CharRevealProps {
  text: string;
  active?: boolean;
  className?: string;
  baseDelayMs?: number;
  staggerMs?: number;
}

/**
 * Character-by-character animated reveal strictly for short Latin/numeric phrases
 * (e.g. "NANOU VOYAGE", "2026 / 2027") so Arabic cursive ligatures are never broken.
 */
export function CharReveal({
  text,
  active = true,
  className = '',
  baseDelayMs = 80,
  staggerMs = 34,
}: CharRevealProps) {
  return (
    <span dir="ltr" aria-label={text} className={`inline-block ${className}`}>
      {text.split('').map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            className={active ? 'animate-char-rise' : 'opacity-0'}
            style={{
              animationDelay: `${baseDelayMs + idx * staggerMs}ms`,
              whiteSpace: char === ' ' ? 'pre' : undefined,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  );
}
