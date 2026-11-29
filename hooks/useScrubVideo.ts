'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getCachedVideoBlobUrl, loadVideoBlobUrl } from '@/lib/videoCache';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type NetworkConnection = {
  saveData?: boolean;
  effectiveType?: string;
};

type UseScrubVideoOptions = {
  containerRef: RefObject<HTMLElement>;
  videoRef: RefObject<HTMLVideoElement>;
  desktopSrc: string;
  mobileSrc?: string;
  enabled?: boolean;
  lazy?: boolean;
  lazyRootMargin?: string;
  end?: string;
  onProgress?: (progress: number) => void;
};

export type UseScrubVideoReturn = {
  isReady: boolean;
  bufferProgress: number;
  hasError: boolean;
  reducedMotion: boolean;
  scrollToProgress: (progress: number) => void;
  skipSection: () => void;
};

function selectVideoSource(desktopSrc: string, mobileSrc?: string): string {
  if (!mobileSrc || typeof window === 'undefined') return desktopSrc;
  const isSmallViewport = window.matchMedia('(max-width: 767px)').matches;
  const connection = (navigator as Navigator & { connection?: NetworkConnection }).connection;
  const saveData = Boolean(connection?.saveData);
  const slowConnection = ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
  return isSmallViewport || saveData || slowConnection ? mobileSrc : desktopSrc;
}

export function useScrubVideo({
  containerRef,
  videoRef,
  desktopSrc,
  mobileSrc,
  enabled = true,
  lazy = false,
  lazyRootMargin = '1400px 0px',
  end = '+=280%',
  onProgress,
}: UseScrubVideoOptions): UseScrubVideoReturn {
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [bufferProgress, setBufferProgress] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollToProgress = useCallback((progress: number) => {
    const clamped = Math.min(Math.max(progress, 0), 1);
    const trigger = triggerRef.current;
    if (trigger) {
      const top = trigger.start + clamped * (trigger.end - trigger.start);
      window.scrollTo({ top, behavior: 'smooth' });
      return;
    }
    onProgressRef.current?.(clamped);
  }, []);

  const skipSection = useCallback(() => {
    const trigger = triggerRef.current;
    if (trigger) {
      window.scrollTo({ top: trigger.end + 2, behavior: 'smooth' });
      return;
    }
    const container = containerRef.current;
    if (container) {
      const bottom = container.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottom, behavior: 'smooth' });
    }
  }, [containerRef]);

  useEffect(() => {
    if (!enabled) return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    setHasError(false);

    let targetTime = 0;
    let smoothTime = 0;
    let raf = 0;
    let killed = false;
    let primed = false;
    let readyHandled = false;
    let loadStarted = false;
    let blobAssigned = false;
    let observer: IntersectionObserver | null = null;

    const applyTime = (time: number) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      if (video.seeking) return;
      const clamped = Math.min(
        Math.max(time, 0.001),
        Math.max(video.duration - 0.04, 0.001)
      );
      if (Math.abs(video.currentTime - clamped) < 0.025) return;
      try {
        video.currentTime = clamped;
      } catch {
        /* seek may reject while metadata is still settling */
      }
    };

    const tick = () => {
      raf = 0;
      if (killed) return;

      if (video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const delta = targetTime - smoothTime;
        const ease = Math.min(0.22, 0.08 + Math.abs(delta) * 0.04);
        smoothTime += delta * ease;
        if (Math.abs(delta) < 0.004) smoothTime = targetTime;
        applyTime(smoothTime);
      }

      const needsMore =
        Math.abs(targetTime - smoothTime) >= 0.004 ||
        (video.readyState >= 2 &&
          Number.isFinite(video.duration) &&
          Math.abs(video.currentTime - targetTime) >= 0.025);

      if (needsMore) {
        raf = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!raf && !killed && !prefersReduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    const primeOnTouch = () => {
      if (primed || !blobAssigned || video.readyState >= 2) return;
      primed = true;
      video.play().then(() => video.pause()).catch(() => {});
    };

    window.addEventListener('touchstart', primeOnTouch, { passive: true, once: true });

    const handleReady = () => {
      if (readyHandled || killed) return;
      readyHandled = true;
      setIsReady(true);
      setBufferProgress(1);

      if (Number.isFinite(video.duration) && video.duration > 0) {
        if (prefersReduced) {
          const completedTime = Math.max(video.duration - 0.1, 0);
          targetTime = completedTime;
          smoothTime = completedTime;
          applyTime(completedTime);
          return;
        }
        const progress = triggerRef.current?.progress ?? 0;
        targetTime = progress * video.duration;
        smoothTime = targetTime;
        applyTime(targetTime);
      }
    };

    const handleSeeked = () => {
      if (killed || prefersReduced) return;
      if (
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        Math.abs(targetTime - video.currentTime) >= 0.025
      ) {
        startLoop();
      }
    };

    const handleError = () => {
      if (killed) return;
      setHasError(true);
    };

    video.addEventListener('loadeddata', handleReady, { once: true });
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('error', handleError);

    if (!prefersReduced) {
      const trigger = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end,
        pin: true,
        pinSpacing: true,
        scrub: 1.05,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onUpdate: (self) => {
          if (Number.isFinite(video.duration) && video.duration > 0) {
            targetTime = self.progress * video.duration;
          }
          onProgressRef.current?.(self.progress);
          startLoop();
        },
      });
      triggerRef.current = trigger;
      onProgressRef.current?.(trigger.progress);
    } else {
      onProgressRef.current?.(0);
    }

    const assignBlobUrl = (blobUrl: string) => {
      if (killed) return;
      blobAssigned = true;
      video.preload = 'auto';
      if (video.getAttribute('src') !== blobUrl) {
        readyHandled = false;
        setIsReady(false);
        video.src = blobUrl;
      }
      if (video.readyState >= 2) {
        handleReady();
      }
    };

    const startLoad = () => {
      if (killed || loadStarted) return;
      loadStarted = true;
      const chosenSrc = selectVideoSource(desktopSrc, mobileSrc);
      const cached = getCachedVideoBlobUrl(chosenSrc);
      if (cached) {
        setBufferProgress(1);
        assignBlobUrl(cached);
        return;
      }

      setBufferProgress(0);
      loadVideoBlobUrl(chosenSrc, (fraction) => {
        if (!killed) {
          setBufferProgress(fraction);
        }
      })
        .then((blobUrl) => {
          assignBlobUrl(blobUrl);
        })
        .catch(() => {
          if (!killed) {
            setHasError(true);
          }
        });
    };

    if (!lazy) {
      startLoad();
    } else if (typeof IntersectionObserver !== 'undefined') {
      video.preload = 'none';
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            startLoad();
          }
        },
        { rootMargin: lazyRootMargin }
      );
      observer.observe(container);
    } else {
      startLoad();
    }

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    };
    window.addEventListener('resize', onResize);

    return () => {
      killed = true;
      if (raf) cancelAnimationFrame(raf);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      observer?.disconnect();
      video.removeEventListener('loadeddata', handleReady);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('error', handleError);
      window.removeEventListener('touchstart', primeOnTouch);
      window.removeEventListener('resize', onResize);
      triggerRef.current?.kill();
      triggerRef.current = null;
    };
  }, [containerRef, desktopSrc, enabled, end, lazy, lazyRootMargin, mobileSrc, videoRef]);

  return {
    isReady,
    bufferProgress,
    hasError,
    reducedMotion,
    scrollToProgress,
    skipSection,
  };
}
