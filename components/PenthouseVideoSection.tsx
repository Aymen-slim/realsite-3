'use client';

import { useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useScrubVideo } from '@/hooks/useScrubVideo';

export default function PenthouseVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const phaseLabelRef = useRef<HTMLSpanElement>(null);
  const scrollCueRef = useRef<HTMLSpanElement>(null);

  const onProgress = useCallback((value: number) => {
    const clamped = Math.min(Math.max(value, 0), 1);
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${clamped})`;
    }
    if (phaseLabelRef.current) {
      phaseLabelRef.current.textContent =
        clamped < 0.35
          ? 'Raw Structure'
          : clamped < 0.72
            ? 'In Composition'
            : 'Finished Terrace';
    }
    if (scrollCueRef.current) {
      scrollCueRef.current.style.opacity = String(Math.max(0, 1 - clamped / 0.08));
    }
  }, []);

  const {
    isReady,
    bufferProgress,
    hasError,
    reducedMotion,
    skipSection,
  } = useScrubVideo({
    containerRef,
    videoRef,
    desktopSrc: '/videos/penthouse-scrub.mp4?v=2',
    mobileSrc: '/videos/penthouse-scrub-mobile.mp4?v=2',
    lazy: true,
    lazyRootMargin: '1400px 0px',
    end: '+=160%',
    onProgress,
  });

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full h-[100dvh] overflow-hidden select-none touch-pan-y ${
        hasError ? 'bg-brand-navy' : 'bg-[#081018]'
      }`}
    >
      {!hasError ? (
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/videos/penthouse-poster.webp?v=2"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
          <video
            ref={videoRef}
            muted
            playsInline
            aria-hidden="true"
            className="relative z-[1] w-full h-full object-cover transition-opacity duration-500 ease-out will-change-[opacity]"
            style={{ opacity: isReady ? 1 : 0 }}
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy to-[#2a4d63]" />
      )}

      <div className="absolute inset-0 z-[2] pointer-events-none bg-[linear-gradient(180deg,rgba(8,16,24,0.52)_0%,rgba(8,16,24,0.34)_38%,rgba(8,16,24,0.56)_68%,rgba(8,16,24,0.74)_100%)]" />
      <div className="absolute inset-0 z-[2] pointer-events-none bg-[radial-gradient(ellipse_66%_52%_at_50%_50%,rgba(8,16,24,0.42)_0%,transparent_100%)]" />

      <div className="relative z-10 w-full h-full max-w-[80rem] mx-auto px-[5%] flex items-center justify-center pt-20 pb-24">
        <div className="text-center max-w-3xl">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase mb-4 text-white/85 [text-shadow:0_1px_12px_rgba(8,16,24,0.4)]">
            Sky Residences
          </p>
          <h2 className="font-display text-white text-[2.4rem] sm:text-5xl md:text-[3.7rem] font-medium leading-[1.08] tracking-tight mb-5 [text-shadow:0_2px_24px_rgba(8,16,24,0.4)]">
            Height, held with restraint.
          </h2>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-normal [text-shadow:0_1px_16px_rgba(8,16,24,0.35)]">
            Infinity terraces, glass lounges, and rooms that dissolve into the city — reserved for those who prefer the view without the noise.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/listing"
              className="inline-flex items-center justify-center bg-white text-brand-ink hover:bg-white/90 text-sm font-semibold px-7 py-3 rounded-full transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#081018]"
            >
              Explore Penthouses
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#081018]/40 backdrop-blur-md text-white border border-white/45 hover:bg-white hover:text-brand-ink text-sm font-semibold px-7 py-3 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#081018]"
            >
              Private Tour
            </Link>
          </div>
        </div>
      </div>

      {!reducedMotion ? (
        <div className="absolute inset-x-0 bottom-5 sm:bottom-8 z-20 max-w-[80rem] mx-auto px-[5%] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              ref={phaseLabelRef}
              className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90 shrink-0"
            >
              Raw Structure
            </span>
            <div className="w-24 sm:w-40 h-[2px] bg-white/25 overflow-hidden rounded-full shrink-0">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-white origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="hidden sm:inline-block text-[11px] tracking-[0.18em] uppercase text-white/70 truncate">
              Finished Terrace
            </span>
          </div>

          <span
            ref={scrollCueRef}
            className="hidden md:inline-block text-[11px] tracking-[0.22em] uppercase text-white/75 pointer-events-none"
          >
            Scroll to reveal terrace
          </span>

          <button
            type="button"
            onClick={skipSection}
            aria-label="Skip terrace transformation"
            className="min-h-[36px] px-3 inline-flex items-center gap-1 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase text-white/80 hover:text-white hover:bg-white/15 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
          >
            <span>Skip</span>
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {!hasError ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10 transition-opacity duration-500 ${
            isReady ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            className="h-full w-full bg-white/70 origin-left transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${Math.max(bufferProgress, 0.08)})` }}
          />
        </div>
      ) : null}
    </div>
  );
}
