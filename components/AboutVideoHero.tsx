'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { useScrubVideo } from '@/hooks/useScrubVideo';
import { applyStageStyles } from '@/hooks/useStageOpacity';

const STAGES = [
  {
    eyebrow: 'The Practice',
    title: 'We build addresses that outlast a market cycle.',
    copy: 'Saturn Estate is an advisory and development studio for waterfront architecture — rigorous in craft, quiet in presentation.',
    actions: [
      { href: '/listing', label: 'View Residences', primary: true },
      { href: '/contact', label: 'Meet the Advisors', primary: false },
    ],
    range: [0, 0, 0.16, 0.28] as const,
  },
  {
    eyebrow: 'Engineering',
    title: 'Structure first. Then the view.',
    copy: 'From deep-water foundations to glass that holds an entire horizon — we treat the building as an instrument, not a backdrop.',
    range: [0.24, 0.34, 0.48, 0.58] as const,
  },
  {
    eyebrow: 'Stewardship',
    title: 'Luxury that does not exhaust the site.',
    copy: 'Biophilic materials, quieter energy systems, and rooms that borrow light from the water rather than compete with it.',
    range: [0.54, 0.64, 0.76, 0.86] as const,
  },
  {
    eyebrow: 'Partnership',
    title: 'An advisor, not a listing mill.',
    copy: 'A decade of private acquisitions. One standard: the home should still feel inevitable ten years from now.',
    actions: [
      { href: '/listing', label: 'Explore Properties', primary: true },
      { href: '/contact', label: 'Begin a Conversation', primary: false },
    ],
    range: [0.82, 0.9, 1, 1.05] as const,
  },
];

const RANGES = STAGES.map((stage) => stage.range);

export default function AboutVideoHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [videoError, setVideoError] = useState(false);

  const onProgress = useCallback((value: number) => {
    applyStageStyles(stageRefs.current, value, RANGES);
  }, []);

  useScrubVideo({
    containerRef,
    videoRef,
    enabled: !videoError,
    end: '+=280%',
    onProgress,
  });

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      data-hero-pin
      className={`relative w-full h-[100dvh] overflow-hidden select-none touch-pan-y ${
        videoError ? 'bg-brand-navy' : 'bg-[#081018]'
      }`}
    >
      {!videoError ? (
        <div className="absolute inset-0 pointer-events-none">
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
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy via-brand-blue to-[#2a4d63]" />
      )}

      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(8,12,16,0.46)_0%,rgba(8,12,16,0.22)_40%,rgba(8,12,16,0.32)_70%,rgba(8,12,16,0.58)_100%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(0,0,0,0.4)_100%)]" />

      <div className="relative z-10 w-full h-full max-w-[80rem] mx-auto px-[5%] flex items-center justify-center pt-24 pb-16">
        <div className="relative w-full max-w-3xl min-h-[280px]">
          {STAGES.map((stage, i) => {
            const Heading = i === 0 ? 'h1' : 'h2';
            return (
              <div
                key={stage.title}
                ref={(node) => {
                  stageRefs.current[i] = node;
                }}
                className="absolute inset-x-0 top-1/2 text-center px-1"
                style={{
                  opacity: i === 0 ? 1 : 0,
                  transform: 'translateY(-50%)',
                  pointerEvents: i === 0 ? 'auto' : 'none',
                  willChange: 'opacity, transform',
                }}
              >
                <p className="mb-4 text-[11px] sm:text-xs font-semibold tracking-[0.32em] uppercase text-white/70">
                  {stage.eyebrow}
                </p>
                <Heading className="font-display text-white text-[2.15rem] sm:text-5xl md:text-[3.55rem] font-medium leading-[1.08] tracking-tight mb-5 text-balance">
                  {stage.title}
                </Heading>
                <p className="text-white/80 text-[15px] sm:text-lg leading-relaxed max-w-2xl mx-auto font-light">
                  {stage.copy}
                </p>
                {stage.actions ? (
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    {stage.actions.map((action) => (
                      <Link
                        key={action.href + action.label}
                        href={action.href}
                        className={
                          action.primary
                            ? 'inline-flex items-center justify-center bg-white text-brand-ink hover:bg-white/90 text-sm font-semibold px-7 py-3 rounded-full transition-transform duration-300 hover:-translate-y-0.5'
                            : 'inline-flex items-center justify-center bg-white/10 backdrop-blur-md text-white border border-white/25 hover:bg-white hover:text-brand-ink text-sm font-semibold px-7 py-3 rounded-full transition-all duration-300'
                        }
                      >
                        {action.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
