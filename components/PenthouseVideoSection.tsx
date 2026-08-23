'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useScrubVideo } from '@/hooks/useScrubVideo';

export default function PenthouseVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useScrubVideo({
    containerRef,
    videoRef,
    enabled: !videoError,
    end: '+=160%',
  });

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full h-[100dvh] overflow-hidden select-none touch-pan-y ${
        videoError ? 'bg-brand-navy' : 'bg-black'
      }`}
    >
      {!videoError ? (
        <div className="absolute inset-0 pointer-events-none">
          <video
            ref={videoRef}
            src="/videos/penthouse-scrub.mp4"
            poster="/videos/penthouse-poster.jpg"
            muted
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy to-[#2a4d63]" />
      )}

      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.18)_45%,rgba(0,0,0,0.5)_100%)]" />

      <div className="relative z-10 w-full h-full max-w-[80rem] mx-auto px-[5%] flex items-center justify-center pt-24 pb-16">
        <div className="text-center max-w-3xl">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.32em] uppercase mb-4 text-white/70">
            Sky Residences
          </p>
          <h2 className="font-display text-white text-[2.4rem] sm:text-5xl md:text-[3.7rem] font-medium leading-[1.08] tracking-tight mb-5">
            Height, held with restraint.
          </h2>
          <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-light">
            Infinity terraces, glass lounges, and rooms that dissolve into the city — reserved for those who prefer the view without the noise.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/listing"
              className="inline-flex items-center justify-center bg-white text-brand-ink hover:bg-white/90 text-sm font-semibold px-7 py-3 rounded-full transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore Penthouses
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur-md text-white border border-white/25 hover:bg-white hover:text-brand-ink text-sm font-semibold px-7 py-3 rounded-full transition-all duration-300"
            >
              Private Tour
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
