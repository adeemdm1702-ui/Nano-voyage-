import { useEffect, useState } from 'react';

export type MotionProfile = 'desktop' | 'tablet' | 'mobile' | 'reduced';

interface MotionSettings {
  profile: MotionProfile;
  isLowResource: boolean;
  isMobile: boolean;
  isDesktop: boolean;
  allowScrub: boolean;
  allowAmbientLoops: boolean;
  counterDurationScale: number;
}

/**
 * Adaptive responsive motion profile:
 * - Desktop: full GSAP ScrollTrigger scrub & layered choreography
 * - Tablet: streamlined reveals with reduced layers
 * - Mobile: GPU one-shot transitions & zero heavy scrub loops
 * - Low-resource / reduced-motion: conservative fast animations
 * Also pauses non-essential animations when the page is hidden.
 */
export function useMotionProfile(): MotionSettings {
  const [state, setState] = useState<MotionSettings>(() => {
    if (typeof window === 'undefined') {
      return {
        profile: 'mobile',
        isLowResource: false,
        isMobile: true,
        isDesktop: false,
        allowScrub: false,
        allowAmbientLoops: false,
        counterDurationScale: 0.78,
      };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const w = window.innerWidth;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 3;
    const lowCpu =
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;
    const isLow = w < 1024 ? lowMem || lowCpu : lowMem;

    if (reduced) {
      return {
        profile: 'reduced',
        isLowResource: true,
        isMobile: w < 768,
        isDesktop: w >= 1024,
        allowScrub: false,
        allowAmbientLoops: false,
        counterDurationScale: 0,
      };
    }

    if (w >= 1024 && !isLow) {
      return {
        profile: 'desktop',
        isLowResource: false,
        isMobile: false,
        isDesktop: true,
        allowScrub: true,
        allowAmbientLoops: true,
        counterDurationScale: 1,
      };
    }

    if (w >= 768) {
      return {
        profile: 'tablet',
        isLowResource: isLow,
        isMobile: false,
        isDesktop: false,
        allowScrub: !isLow,
        allowAmbientLoops: !isLow,
        counterDurationScale: 0.85,
      };
    }

    return {
      profile: 'mobile',
      isLowResource: isLow,
      isMobile: true,
      isDesktop: false,
      allowScrub: false,
      allowAmbientLoops: false,
      counterDurationScale: 0.72,
    };
  });

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqTablet = window.matchMedia('(min-width: 768px)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');

    const evaluate = () => {
      const reduced = mqReduced.matches;
      const isDesktopWidth = mqDesktop.matches;
      const isTabletWidth = mqTablet.matches;
      const nav = navigator as Navigator & { deviceMemory?: number };
      const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 3;
      const lowCpu =
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4;
      const isLow = !isDesktopWidth ? lowMem || lowCpu : lowMem;

      if (reduced) {
        setState({
          profile: 'reduced',
          isLowResource: true,
          isMobile: !isTabletWidth,
          isDesktop: isDesktopWidth,
          allowScrub: false,
          allowAmbientLoops: false,
          counterDurationScale: 0,
        });
      } else if (isDesktopWidth && !isLow) {
        setState({
          profile: 'desktop',
          isLowResource: false,
          isMobile: false,
          isDesktop: true,
          allowScrub: true,
          allowAmbientLoops: true,
          counterDurationScale: 1,
        });
      } else if (isTabletWidth) {
        setState({
          profile: 'tablet',
          isLowResource: isLow,
          isMobile: false,
          isDesktop: false,
          allowScrub: !isLow,
          allowAmbientLoops: !isLow,
          counterDurationScale: 0.85,
        });
      } else {
        setState({
          profile: 'mobile',
          isLowResource: isLow,
          isMobile: true,
          isDesktop: false,
          allowScrub: false,
          allowAmbientLoops: false,
          counterDurationScale: 0.72,
        });
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        document.documentElement.classList.add('page-hidden');
      } else {
        document.documentElement.classList.remove('page-hidden');
      }
    };

    mqReduced.addEventListener('change', evaluate);
    mqTablet.addEventListener('change', evaluate);
    mqDesktop.addEventListener('change', evaluate);
    document.addEventListener('visibilitychange', handleVisibility);
    handleVisibility();

    return () => {
      mqReduced.removeEventListener('change', evaluate);
      mqTablet.removeEventListener('change', evaluate);
      mqDesktop.removeEventListener('change', evaluate);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.documentElement.classList.remove('page-hidden');
    };
  }, []);

  return state;
}
