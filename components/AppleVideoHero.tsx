'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AppleVideoHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [progress, setProgress] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (videoError) return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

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
        
        // Smooth lerping (0.12 provides silky smooth friction)
        smoothTime += (targetTime - smoothTime) * 0.12;

        const clampedTarget = Math.max(0.01, Math.min(duration - 0.05, smoothTime));

        // Only seek when ready and delta is significant
        if (!isSeeking && Math.abs(clampedTarget - video.currentTime) > 0.015) {
          isSeeking = true;
          video.currentTime = clampedTarget;

          // Safety timeout
          if (seekTimeout) clearTimeout(seekTimeout);
          seekTimeout = setTimeout(() => {
            isSeeking = false;
          }, 120);
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    // Create GSAP ScrollTrigger Pin for both Mobile and Desktop
    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: '+=450%',
      pin: true,
      pinSpacing: true,
      scrub: true,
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

  const stage1Opacity = getStageOpacity(0.0, 0.0, 0.18, 0.26);
  const stage2Opacity = getStageOpacity(0.24, 0.32, 0.46, 0.54);
  const stage3Opacity = getStageOpacity(0.52, 0.60, 0.74, 0.82);
  const stage4Opacity = getStageOpacity(0.80, 0.88, 1.0, 1.0);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[100dvh] overflow-hidden ${
        videoError ? 'bg-gradient-to-b from-brand-blue via-brand-blue-light to-brand-bg-gray' : 'bg-transparent'
      }`}
    >
      {/* Video Background Layer */}
      {!videoError && (
        <div className="absolute inset-0 w-full h-full">
          <video
            ref={videoRef}
            src="/videos/hero-scrub.mp4"
            poster="/videos/hero-poster.jpg"
            muted
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Fallback Gradient if video is missing/error */}
      {videoError && (
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue to-brand-bg-gray" />
      )}

      {/* Interactive Overlays (Works on Mobile, Tablet & Desktop) */}
      <div className="relative z-10 w-full h-full max-w-[80rem] mx-auto px-[5%] flex flex-col justify-between pt-24 pb-8 md:pt-28 md:pb-12 pointer-events-none">
        {/* Top spacer */}
        <div className="h-2 md:h-4" />

        {/* Staged Narrative Sections */}
        <div className="relative flex-1 flex items-center justify-center min-h-[260px] md:min-h-[320px]">
          {/* Stage 1 (0% - 25%) */}
          <div
            style={{
              opacity: stage1Opacity,
              transform: `translateY(${(1 - stage1Opacity) * 20}px) scale(${0.96 + stage1Opacity * 0.04})`,
              pointerEvents: stage1Opacity > 0.4 ? 'auto' : 'none',
            }}
            className="absolute inset-x-0 text-center max-w-3xl mx-auto transition-all duration-300 ease-out px-2"
          >
            <h1 className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-3 sm:mb-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Your Home Search, Simplified – Explore with Us!
            </h1>
            <p className="text-white/95 text-sm sm:text-base md:text-xl leading-relaxed mb-6 sm:mb-8 max-w-2xl mx-auto font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Welcome to Real Estatoe, where your journey to finding the perfect home begins. Whether you&apos;re searching for a waterfront villa, a penthouse, or an investment estate.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/listing"
                className="inline-flex items-center justify-center bg-white text-black hover:bg-white/90 text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
              >
                Browse Listing
              </Link>
              <Link
                href="/list-your-place"
                className="inline-flex items-center justify-center bg-white/20 backdrop-blur-md text-white border border-white/40 hover:bg-white hover:text-black text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
              >
                List Your Place
              </Link>
            </div>
          </div>

          {/* Stage 2 (25% - 55%) */}
          <div
            style={{
              opacity: stage2Opacity,
              transform: `translateY(${(1 - stage2Opacity) * 20}px) scale(${0.96 + stage2Opacity * 0.04})`,
              pointerEvents: stage2Opacity > 0.4 ? 'auto' : 'none',
            }}
            className="absolute inset-x-0 text-center max-w-2xl mx-auto transition-all duration-300 ease-out px-2"
          >
            <div className="text-brand-blue-tag text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Bespoke Architecture
            </div>
            <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-3 sm:mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Architectural Elegance on the Waterfront
            </h2>
            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Seamless indoor-outdoor living engineered with cantilevered glass terraces and organic materials.
            </p>
          </div>

          {/* Stage 3 (55% - 80%) */}
          <div
            style={{
              opacity: stage3Opacity,
              transform: `translateY(${(1 - stage3Opacity) * 20}px) scale(${0.96 + stage3Opacity * 0.04})`,
              pointerEvents: stage3Opacity > 0.4 ? 'auto' : 'none',
            }}
            className="absolute inset-x-0 text-center max-w-2xl mx-auto transition-all duration-300 ease-out px-2"
          >
            <div className="text-brand-blue-tag text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 sm:mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Panoramic Perspectives
            </div>
            <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-3 sm:mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Panoramic Views, Crafted for Distinction
            </h2>
            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Wake up to endless ocean horizons, private docks, and world-class resort amenities at your doorstep.
            </p>
          </div>

          {/* Stage 4 (80% - 100%) */}
          <div
            style={{
              opacity: stage4Opacity,
              transform: `translateY(${(1 - stage4Opacity) * 20}px) scale(${0.96 + stage4Opacity * 0.04})`,
              pointerEvents: stage4Opacity > 0.4 ? 'auto' : 'none',
            }}
            className="absolute inset-x-0 text-center max-w-3xl mx-auto transition-all duration-300 ease-out px-2"
          >
            <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-3 sm:mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Your Dream Property Awaits
            </h2>
            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Schedule a private viewing today or explore our hand-picked collection of prime luxury residences.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/listing"
                className="inline-flex items-center justify-center bg-white text-black hover:bg-white/90 text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
              >
                Explore Listings
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white/20 backdrop-blur-md text-white border border-white/40 hover:bg-white hover:text-black text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
              >
                Contact An Advisor
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Scrub Pill & Progress Indicator */}
        <div className="flex items-center justify-between pointer-events-auto border-t border-white/20 pt-3 sm:pt-4">
          <div className="text-[10px] sm:text-xs text-white/80 font-mono tracking-wider drop-shadow">
            SCROLL TO EXPLORE
          </div>

          {/* Interactive Progress Bar */}
          <div className="flex items-center gap-2 sm:gap-3 bg-black/30 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/20 shadow-lg">
            <div className="w-16 sm:w-28 md:w-36 h-1 sm:h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-75 ease-out rounded-full"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <span className="text-[10px] sm:text-xs font-mono text-white/90">
              {Math.round(progress * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
