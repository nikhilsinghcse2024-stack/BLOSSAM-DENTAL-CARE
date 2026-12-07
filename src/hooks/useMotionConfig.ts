import { useEffect, useState } from 'react';

export interface MotionConfig {
  prefersReducedMotion: boolean;
  isMobileOrLowEnd: boolean;
  allowHeavyMotion: boolean;
}

export function useMotionConfig(): MotionConfig {
  const [config, setConfig] = useState<MotionConfig>(() => {
    if (typeof window === 'undefined') {
      return {
        prefersReducedMotion: false,
        isMobileOrLowEnd: false,
        allowHeavyMotion: true,
      };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smallViewport = window.innerWidth < 768;
    const lowCores =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;
    const isMobileOrLowEnd = smallViewport || lowCores;
    return {
      prefersReducedMotion: reduced,
      isMobileOrLowEnd,
      allowHeavyMotion: !reduced && !isMobileOrLowEnd,
    };
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const reduced = mq.matches;
      const smallViewport = window.innerWidth < 768;
      const lowCores =
        typeof navigator !== 'undefined' &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4;
      const isMobileOrLowEnd = smallViewport || lowCores;
      setConfig({
        prefersReducedMotion: reduced,
        isMobileOrLowEnd,
        allowHeavyMotion: !reduced && !isMobileOrLowEnd,
      });
    };

    mq.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      mq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return config;
}
