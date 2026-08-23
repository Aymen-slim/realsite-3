'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutVideoHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [progress, setProgress] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (videoError) return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // Prime video playback on mobile touch / scroll so iOS WebKit allows seeking
    const primeVideo = () => {
      if (video) {
        video.play().then(() => {
          video.pause();
        }).catch(() => {});
      }
    };
    window.addEventListener('touchstart', primeVideo, { passive: true, once: true });
    window.addEventListener('scroll', primeVideo, { passive: true, once: true });

    let targetTime = 0;
    let smoothTime = 0;
    let isSeeking = false;
    let seekTimeout: NodeJS.Timeout | null = null;
    let animationFrameId: number;

    const onSeeked = () => {
      isSeeking = false;
      if (seekTimeout) {
        clearTimeout(seekTimeout);
        seekTimeout = null;
      }
    };

    video.addEventListener('seeked', onSeeked);

    // rAF loop that lerps toward targetTime and only seeks after 'seeked' event
    const renderLoop = () => {
      if (video.readyState >= 2) {
        const duration = video.duration || 10;
        
        // Smooth lerping
        smoothTime += (targetTime - smoothTime) * 0.15;

        const clampedTarget = Math.max(0.01, Math.min(duration - 0.05, smoothTime));

        // Only seek when ready and delta is noticeable
        if (!isSeeking && Math.abs(clampedTarget - video.currentTime) > 0.015) {
          isSeeking = true;
          video.currentTime = clampedTarget;

          // Safety timeout
          if (seekTimeout) clearTimeout(seekTimeout);
          seekTimeout = setTimeout(() => {
            isSeeking = false;
          }, 100);
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    // Create GSAP ScrollTrigger Pin for Mobile & Desktop
    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: '+=350%',
      pin: true,
      pinSpacing: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const currentProgress = self.progress;
        setProgress(currentProgress);
        if (video.duration) {
          targetTime = currentProgress * video.duration;
        }
      },
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (seekTimeout) clearTimeout(seekTimeout);
      video.removeEventListener('seeked', onSeeked);
      window.removeEventListener('touchstart', primeVideo);
      window.removeEventListener('scroll', primeVideo);
      scrollTriggerInstance.kill();
    };
  }, [videoError]);

  // Stage opacity calculations for smooth storytelling transitions
  const getStageOpacity = (start: number, peakStart: number, peakEnd: number, end: number) => {
    if (progress < start || progress > end) return 0;
    if (progress >= peakStart && progress <= peakEnd) return 1;
    if (progress < peakStart) {
      return (progress - start) / (peakStart - start);
    }
    return 1 - (progress - peakEnd) / (end - peakEnd);
  };

  const stage1Opacity = getStageOpacity(0.0, 0.0, 0.20, 0.28);
  const stage2Opacity = getStageOpacity(0.26, 0.34, 0.48, 0.56);
  const stage3Opacity = getStageOpacity(0.54, 0.62, 0.76, 0.84);
  const stage4Opacity = getStageOpacity(0.82, 0.90, 1.0, 1.0);

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full h-[100dvh] overflow-hidden select-none touch-pan-y ${
        videoError ? 'bg-gradient-to-b from-brand-blue via-brand-blue-light to-brand-bg-gray' : 'bg-transparent'
      }`}
    >
      {/* Video Background Layer - pointer-events-none ensures touch scrolls the page */}
      {!videoError && (
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none">
          <video
            ref={videoRef}
            src="/videos/about-hero-scrub.mp4"
            poster="/videos/about-hero-poster.jpg"
            muted
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover pointer-events-none select-none"
          />
        </div>
      )}

      {/* Fallback Gradient if video is missing/error */}
      {videoError && (
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue to-brand-bg-gray pointer-events-none" />
      )}

      {/* Dark Subtle Ambient Vignette Overlay */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none" />

      {/* Interactive Overlays */}
      <div className="relative z-10 w-full h-full max-w-[80rem] mx-auto px-[5%] flex flex-col justify-between pt-24 pb-8 md:pt-28 md:pb-12 pointer-events-none">
        {/* Top spacer */}
        <div className="h-2 md:h-4 pointer-events-none" />

        {/* Staged Narrative Sections */}
        <div className="relative flex-1 flex items-center justify-center min-h-[260px] md:min-h-[320px] pointer-events-none">
          {/* Stage 1 (0% - 25%) */}
          <div
            style={{
              opacity: stage1Opacity,
              transform: `translateY(${(1 - stage1Opacity) * 20}px) scale(${0.96 + stage1Opacity * 0.04})`,
              pointerEvents: stage1Opacity > 0.4 ? 'auto' : 'none',
            }}
            className="absolute inset-x-0 text-center max-w-3xl mx-auto transition-all duration-300 ease-out px-2 pointer-events-none"
          >
            <div className="text-brand-blue-tag text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              About Saturn Estate
            </div>
            <h1 className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-3 sm:mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] pointer-events-none">
              Pioneering the Next Era of Luxury Development
            </h1>
            <p className="text-white/95 text-sm sm:text-base md:text-xl leading-relaxed mb-6 sm:mb-8 max-w-2xl mx-auto font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] pointer-events-none">
              Founded on the principles of visionary architecture and uncompromising craftsmanship, Saturn Estate transforms waterfront skylines into enduring generational icons.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pointer-events-auto">
              <Link
                href="/listing"
                className="inline-flex items-center justify-center bg-white text-black hover:bg-white/90 text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
              >
                Browse Listings
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white/20 backdrop-blur-md text-white border border-white/40 hover:bg-white hover:text-black text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
              >
                Contact Advisors
              </Link>
            </div>
          </div>

          {/* Stage 2 (25% - 55%) */}
          <div
            style={{
              opacity: stage2Opacity,
              transform: `translateY(${(1 - stage2Opacity) * 20}px) scale(${0.96 + stage2Opacity * 0.04})`,
            }}
            className="absolute inset-x-0 text-center max-w-2xl mx-auto transition-all duration-300 ease-out px-2 pointer-events-none"
          >
            <div className="text-brand-blue-tag text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Visionary Engineering
            </div>
            <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-3 sm:mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Engineering Iconic Waterfront Architecture
            </h2>
            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              From deep-water foundation caissons to cantilevered panoramic glass towers, we push the boundaries of structural excellence.
            </p>
          </div>

          {/* Stage 3 (55% - 80%) */}
          <div
            style={{
              opacity: stage3Opacity,
              transform: `translateY(${(1 - stage3Opacity) * 20}px) scale(${0.96 + stage3Opacity * 0.04})`,
            }}
            className="absolute inset-x-0 text-center max-w-2xl mx-auto transition-all duration-300 ease-out px-2 pointer-events-none"
          >
            <div className="text-brand-blue-tag text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Sustainable Luxury
            </div>
            <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-3 sm:mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Harmonizing Nature with Modern Distinction
            </h2>
            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Every residence is designed with biophilic materials, self-sustaining micro-grids, and seamless ocean-to-sky living spaces.
            </p>
          </div>

          {/* Stage 4 (80% - 100%) */}
          <div
            style={{
              opacity: stage4Opacity,
              transform: `translateY(${(1 - stage4Opacity) * 20}px) scale(${0.96 + stage4Opacity * 0.04})`,
            }}
            className="absolute inset-x-0 text-center max-w-3xl mx-auto transition-all duration-300 ease-out px-2 pointer-events-none"
          >
            <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-3 sm:mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Your Trusted Real Estate Partner
            </h2>
            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              With over a decade of luxury acquisitions and advisory excellence, our team is dedicated to turning your property ambitions into reality.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pointer-events-auto">
              <Link
                href="/listing"
                className="inline-flex items-center justify-center bg-white text-black hover:bg-white/90 text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
              >
                Explore Properties
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white/20 backdrop-blur-md text-white border border-white/40 hover:bg-white hover:text-black text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
