import { useEffect } from 'react';

/**
 * Safely activates scroll-reveal animations using IntersectionObserver with
 * cleanup and a safety fallback so elements can never stay permanently hidden.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal-item').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    document.documentElement.classList.add('js-reveal-enabled');

    const elements = Array.from(document.querySelectorAll('.reveal-item'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -32px 0px',
        threshold: 0.08,
      }
    );

    elements.forEach((el) => {
      // Immediately reveal items already inside or above the viewport
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    // Safety fallback: ensure no element stays hidden if a browser throttles observers
    const safetyTimer = window.setTimeout(() => {
      document.querySelectorAll('.reveal-item:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add('is-visible');
        }
      });
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
      document.documentElement.classList.remove('js-reveal-enabled');
    };
  }, []);
}
