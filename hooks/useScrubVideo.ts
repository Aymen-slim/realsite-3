'use client';

import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type UseScrubVideoOptions = {
  containerRef: RefObject<HTMLElement>;
  videoRef: RefObject<HTMLVideoElement>;
  enabled?: boolean;
  end?: string;
  onProgress?: (progress: number) => void;
};

export function useScrubVideo({
  containerRef,
  videoRef,
  enabled = true,
  end = '+=280%',
  onProgress,
}: UseScrubVideoOptions) {
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    if (!enabled) return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetTime = 0;
    let smoothTime = 0;
    let raf = 0;
    let killed = false;
    let trigger: ScrollTrigger | null = null;
    let primed = false;

    const applyTime = (time: number) => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const next = Math.min(Math.max(time, 0.001), Math.max(video.duration - 0.04, 0.001));
      if (Math.abs(video.currentTime - next) < 0.028) return;
      try {
        const media = video as HTMLVideoElement & { fastSeek?: (t: number) => void };
        if (typeof media.fastSeek === 'function') {
          media.fastSeek(next);
        } else {
          video.currentTime = next;
        }
      } catch {
        /* seek may reject while metadata is still settling */
      }
    };

    const prime = () => {
      if (primed) return;
      primed = true;
      video.play().then(() => video.pause()).catch(() => {});
    };

    window.addEventListener('touchstart', prime, { passive: true, once: true });
    window.addEventListener('pointerdown', prime, { passive: true, once: true });
    window.addEventListener('scroll', prime, { passive: true, once: true });

    const tick = () => {
      if (video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const delta = targetTime - smoothTime;
        const ease = reduceMotion ? 1 : Math.min(0.2, 0.06 + Math.abs(delta) * 0.035);
        smoothTime += delta * ease;
        if (Math.abs(delta) < 0.01) smoothTime = targetTime;
        applyTime(smoothTime);
      }
      raf = requestAnimationFrame(tick);
    };

    const build = () => {
      if (killed) return;
      trigger?.kill();

      trigger = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: reduceMotion ? '+=20%' : end,
        pin: true,
        pinSpacing: true,
        scrub: reduceMotion ? false : 1.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onUpdate: (self) => {
          if (video.duration) {
            targetTime = self.progress * video.duration;
          }
          onProgressRef.current?.(self.progress);
        },
      });

      onProgressRef.current?.(trigger.progress);
    };

    raf = requestAnimationFrame(tick);

    if (video.readyState >= 1) {
      build();
    } else {
      video.addEventListener('loadedmetadata', build, { once: true });
    }

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    };
    window.addEventListener('resize', onResize);

    return () => {
      killed = true;
      cancelAnimationFrame(raf);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      video.removeEventListener('loadedmetadata', build);
      window.removeEventListener('touchstart', prime);
      window.removeEventListener('pointerdown', prime);
      window.removeEventListener('scroll', prime);
      window.removeEventListener('resize', onResize);
      trigger?.kill();
    };
  }, [containerRef, enabled, end, videoRef]);
}
