'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PenthouseVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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

    // Create smooth GSAP ScrollTrigger Pin with zero jumping
    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: '+=200%',
      pin: true,
      pinSpacing: true,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const currentProgress = self.progress;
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

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full h-[100dvh] overflow-hidden select-none touch-pan-y ${
        videoError ? 'bg-gradient-to-b from-brand-blue via-brand-blue-light to-brand-bg-gray' : 'bg-black'
      }`}
    >
      {/* 100% Full Width Video Background Layer */}
      {!videoError && (
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none">
          <video
            ref={videoRef}
            src="/videos/penthouse-scrub.mp4"
            poster="/videos/penthouse-poster.jpg"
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

      {/* Subtle Ambient Vignette Overlay */}
      <div className="absolute inset-0 bg-black/35 pointer-events-none" />

      {/* Single Statement Text Overlay - 100% page width layout */}
      <div className="relative z-10 w-full h-full max-w-[80rem] mx-auto px-[5%] flex flex-col justify-between pt-24 pb-12 md:pt-32 md:pb-16 pointer-events-none">
        {/* Top spacer */}
        <div className="h-2 md:h-4 pointer-events-none" />

        {/* Static Statement (No changing text) */}
        <div className="relative flex-1 flex items-center justify-center text-center max-w-3xl mx-auto px-4 pointer-events-none">
          <div className="pointer-events-none">
            <div className="text-brand-blue-tag text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 sm:mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] pointer-events-none">
              Exclusive Sky Residences
            </div>
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4 sm:mb-6 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] pointer-events-none">
              Sky-High Elegance, Redefined
            </h2>
            <p className="text-white/95 text-base sm:text-lg md:text-xl leading-relaxed mb-6 sm:mb-8 max-w-2xl mx-auto font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] pointer-events-none">
              Experience private infinity terraces, cantilevered glass sky-lounges, and seamless indoor-outdoor entertaining elevated above the cityscape.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pointer-events-auto">
              <Link
                href="/listing"
                className="inline-flex items-center justify-center bg-white text-black hover:bg-white/90 text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
              >
                Explore Penthouses
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white/20 backdrop-blur-md text-white border border-white/40 hover:bg-white hover:text-black text-sm sm:text-base font-semibold px-6 py-2.5 sm:px-8 sm:py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
              >
                Schedule Private Tour
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom spacer */}
        <div className="h-2 md:h-4 pointer-events-none" />
      </div>
    </div>
  );
}
