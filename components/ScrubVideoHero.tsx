'use client';

import { useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useScrubVideo } from '@/hooks/useScrubVideo';
import { applyStageStyles, stageOpacity } from '@/hooks/useStageOpacity';

export type ScrubHeroAction = {
  href: string;
  label: string;
  primary: boolean;
};

export type ScrubHeroStage = {
  eyebrow: string;
  title: string;
  copy: string;
  actions?: readonly ScrubHeroAction[];
  range: readonly [number, number, number, number];
};

type ScrubVideoHeroProps = {
  desktopSrc: string;
  mobileSrc: string;
  posterSrc: string;
  stages: readonly ScrubHeroStage[];
  end?: string;
  skipLabel?: string;
};

export default function ScrubVideoHero({
  desktopSrc,
  mobileSrc,
  posterSrc,
  stages,
  end = '+=280%',
  skipLabel = 'Skip intro video',
}: ScrubVideoHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const chapterNumRef = useRef<HTMLSpanElement>(null);
  const chapterEyebrowRef = useRef<HTMLSpanElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const chapterBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastActiveRef = useRef(0);

  const ranges = useMemo(() => stages.map((stage) => stage.range), [stages]);
  const stageTargets = useMemo(
    () =>
      stages.map((stage, i) => {
        if (i === 0) return 0;
        const [, holdStart, holdEnd] = stage.range;
        return Math.min((holdStart + Math.min(holdEnd, 1)) / 2, 0.96);
      }),
    [stages]
  );

  const onProgress = useCallback(
    (value: number) => {
      applyStageStyles(stageRefs.current, value, ranges);

      const clamped = Math.min(Math.max(value, 0), 1);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
      }

      if (scrollCueRef.current) {
        const cueOpacity = Math.max(0, 1 - clamped / 0.06);
        scrollCueRef.current.style.opacity = String(cueOpacity);
      }

      let bestIdx = 0;
      let bestOpacity = -1;
      for (let i = 0; i < ranges.length; i += 1) {
        const op = stageOpacity(value, ...ranges[i]);
        if (op > bestOpacity) {
          bestOpacity = op;
          bestIdx = i;
        }
      }

      if (bestIdx !== lastActiveRef.current) {
        lastActiveRef.current = bestIdx;
        const totalStr = String(stages.length).padStart(2, '0');
        const currentStr = String(bestIdx + 1).padStart(2, '0');
        if (chapterNumRef.current) {
          chapterNumRef.current.textContent = `${currentStr} / ${totalStr}`;
        }
        if (chapterEyebrowRef.current) {
          chapterEyebrowRef.current.textContent = stages[bestIdx]?.eyebrow ?? '';
        }
        chapterBtnRefs.current.forEach((btn, idx) => {
          if (!btn) return;
          const active = idx === bestIdx;
          btn.setAttribute('aria-current', active ? 'true' : 'false');
          btn.dataset.active = active ? 'true' : 'false';
        });
      }
    },
    [ranges, stages]
  );

  const {
    isReady,
    bufferProgress,
    hasError,
    reducedMotion,
    scrollToProgress,
    skipSection,
  } = useScrubVideo({
    containerRef,
    videoRef,
    desktopSrc,
    mobileSrc,
    lazy: false,
    end,
    onProgress,
  });

  const totalLabel = String(stages.length).padStart(2, '0');

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      data-hero-pin
      className={`relative w-full h-[100dvh] overflow-hidden select-none touch-pan-y ${
        hasError ? 'bg-brand-navy' : 'bg-[#081018]'
      }`}
    >
      {!hasError ? (
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={posterSrc}
            alt=""
            fill
            priority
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
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy via-brand-blue to-[#2a4d63]" />
      )}

      <div className="absolute inset-0 z-[2] pointer-events-none bg-[linear-gradient(180deg,rgba(8,16,24,0.62)_0%,rgba(8,16,24,0.28)_24%,rgba(8,16,24,0.48)_52%,rgba(8,16,24,0.38)_76%,rgba(8,16,24,0.74)_100%)]" />
      <div className="absolute inset-0 z-[2] pointer-events-none bg-[radial-gradient(ellipse_68%_54%_at_50%_50%,rgba(8,16,24,0.44)_0%,rgba(8,16,24,0.16)_58%,transparent_100%)]" />

      <div className="relative z-10 w-full h-full max-w-[80rem] mx-auto px-[5%] flex items-center justify-center pt-20 pb-24">
        <div className="relative w-full max-w-3xl min-h-[280px]">
          {stages.map((stage, i) => {
            const Heading = i === 0 ? 'h1' : 'h2';
            return (
              <div
                key={stage.title}
                ref={(node) => {
                  stageRefs.current[i] = node;
                }}
                aria-hidden={i === 0 ? undefined : true}
                className="absolute inset-x-0 top-1/2 text-center px-1"
                style={{
                  opacity: i === 0 ? 1 : 0,
                  transform: 'translateY(-50%)',
                  pointerEvents: i === 0 ? 'auto' : 'none',
                  willChange: 'opacity, transform',
                }}
              >
                <p className="mb-4 text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-white/85 [text-shadow:0_1px_12px_rgba(8,16,24,0.4)]">
                  {stage.eyebrow}
                </p>
                <Heading className="font-display text-white text-[2.2rem] sm:text-5xl md:text-[3.65rem] font-medium leading-[1.08] tracking-tight mb-5 text-balance [text-shadow:0_2px_24px_rgba(8,16,24,0.4)]">
                  {stage.title}
                </Heading>
                <p className="text-white/90 text-[15px] sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal text-pretty [text-shadow:0_1px_16px_rgba(8,16,24,0.35)]">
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
                            ? 'inline-flex items-center justify-center bg-white text-brand-ink hover:bg-white/90 text-sm font-semibold px-7 py-3 rounded-full transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#081018]'
                            : 'inline-flex items-center justify-center bg-[#081018]/40 backdrop-blur-md text-white border border-white/45 hover:bg-white hover:text-brand-ink text-sm font-semibold px-7 py-3 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#081018]'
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

      {!reducedMotion ? (
        <div className="absolute inset-x-0 bottom-5 sm:bottom-8 z-20 max-w-[80rem] mx-auto px-[5%] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              ref={chapterNumRef}
              className="text-[11px] font-semibold tracking-[0.2em] text-white/90 tabular-nums shrink-0"
            >
              01 / {totalLabel}
            </span>
            <div className="hidden sm:block w-36 h-[2px] bg-white/25 overflow-hidden rounded-full shrink-0">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-white origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span
              ref={chapterEyebrowRef}
              className="hidden sm:inline-block text-[11px] tracking-[0.18em] uppercase text-white/75 truncate"
            >
              {stages[0]?.eyebrow}
            </span>
          </div>

          <div
            ref={scrollCueRef}
            className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-white/80 pointer-events-none"
          >
            <span>Scroll to explore</span>
            <span className="inline-block w-px h-4 bg-white/60" />
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <div className="flex items-center" role="group" aria-label="Story chapters">
              {stages.map((stage, i) => (
                <button
                  key={stage.eyebrow}
                  type="button"
                  ref={(node) => {
                    chapterBtnRefs.current[i] = node;
                  }}
                  onClick={() => scrollToProgress(stageTargets[i])}
                  aria-label={`Jump to chapter ${String(i + 1).padStart(2, '0')}: ${stage.eyebrow}`}
                  aria-current={i === 0 ? 'true' : 'false'}
                  data-active={i === 0 ? 'true' : 'false'}
                  className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full text-[11px] font-semibold tracking-[0.14em] tabular-nums transition-colors duration-200 text-white/65 hover:text-white data-[active=true]:text-white data-[active=true]:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={skipSection}
              aria-label={skipLabel}
              className="min-h-[36px] px-3 inline-flex items-center gap-1 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase text-white/80 hover:text-white hover:bg-white/15 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Skip</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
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
