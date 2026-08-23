'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { useScrubVideo } from '@/hooks/useScrubVideo';
import { applyStageStyles } from '@/hooks/useStageOpacity';

const STAGES = [
  {
    eyebrow: 'Private Collection',
    title: 'Residences shaped by water, light, and time.',
    copy: 'Saturn Estate curates waterfront villas, sky residences, and private estates — each chosen for architecture, setting, and the way it is lived in.',
    actions: [
      { href: '/listing', label: 'View Residences', primary: true },
      { href: '/list-your-place', label: 'List a Property', primary: false },
    ],
    range: [0, 0, 0.16, 0.28] as const,
  },
  {
    eyebrow: 'Architecture',
    title: 'Glass, stone, and the line of the horizon.',
    copy: 'Cantilevered terraces and rooms that open to the water. Interiors composed for quiet, not spectacle.',
    range: [0.24, 0.34, 0.48, 0.58] as const,
  },
  {
    eyebrow: 'Setting',
    title: 'Mornings that begin at the edge of the sea.',
    copy: 'Private docks, resort amenities, and an uninterrupted view — the rare kind of address that asks nothing more of you.',
    range: [0.54, 0.64, 0.76, 0.86] as const,
  },
  {
    eyebrow: 'By Appointment',
    title: 'A residence waiting to be claimed.',
    copy: 'Arrange a private viewing, or browse the collection of homes we represent.',
    actions: [
      { href: '/listing', label: 'Explore the Collection', primary: true },
      { href: '/contact', label: 'Speak with an Advisor', primary: false },
    ],
    range: [0.82, 0.9, 1, 1.05] as const,
  },
];

const RANGES = STAGES.map((stage) => stage.range);

export default function AppleVideoHero() {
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
            src="/videos/about-hero-scrub.mp4"
            poster="/videos/about-hero-poster.jpg"
            muted
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover will-change-[opacity]"
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy via-brand-blue to-[#2a4d63]" />
      )}

      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(8,12,16,0.42)_0%,rgba(8,12,16,0.18)_38%,rgba(8,12,16,0.28)_72%,rgba(8,12,16,0.55)_100%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.38)_100%)]" />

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
                <Heading className="font-display text-white text-[2.15rem] sm:text-5xl md:text-[3.65rem] font-medium leading-[1.08] tracking-tight mb-5 text-balance">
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
