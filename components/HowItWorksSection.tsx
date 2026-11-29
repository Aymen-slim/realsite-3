'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stageOpacity } from '@/hooks/useStageOpacity';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    number: '01',
    title: 'A conversation, not a pitch',
    description:
      'Tell us how you live — light, water, privacy, the rooms that matter. We listen first, then open the collection that fits.',
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cd4a92133be876b45_Image_1.jpg',
    alt: 'Advisors discussing a residence',
  },
  {
    number: '02',
    title: 'Viewings on your terms',
    description:
      'Private tours arranged around your calendar. No crowded open houses — just the home, the light, and time to decide.',
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9c496b7b6fa1c9e9c2_Image_2.jpg',
    alt: 'Interior of a modern residence',
  },
  {
    number: '03',
    title: 'Closed with discretion',
    description:
      'When the house is the one, we handle negotiation, diligence, and the last mile — so the only ceremony left is the key.',
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cbc8918ca54677bbb_Image_3.jpg',
    alt: 'Keys to a new residence',
  },
];

const RANGES: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, 0, 0.22, 0.38],
  [0.26, 0.4, 0.58, 0.74],
  [0.62, 0.76, 1, 1.08],
];

function paint(
  cards: Array<HTMLElement | null>,
  dots: Array<HTMLElement | null>,
  buttons: Array<HTMLButtonElement | null>,
  progress: number
) {
  cards.forEach((card, i) => {
    if (!card) return;
    const opacity = stageOpacity(progress, ...RANGES[i]);
    const rise = (1 - opacity) * 28;
    const isInteractive = opacity > 0.5;
    card.style.opacity = String(opacity);
    card.style.transform = `translateY(${rise}px)`;
    card.style.pointerEvents = isInteractive ? 'auto' : 'none';
    if (isInteractive) {
      card.removeAttribute('aria-hidden');
      (card as HTMLElement & { inert?: boolean }).inert = false;
    } else {
      card.setAttribute('aria-hidden', 'true');
      (card as HTMLElement & { inert?: boolean }).inert = true;
    }
  });

  const active = RANGES.reduce((best, range, i) => {
    const opacity = stageOpacity(progress, ...range);
    return opacity > best.opacity ? { i, opacity } : best;
  }, { i: 0, opacity: -1 }).i;

  dots.forEach((dot, i) => {
    if (!dot) return;
    const on = i === active;
    dot.style.width = on ? '40px' : '12px';
    dot.style.backgroundColor = on ? '#163044' : 'rgba(184, 192, 198, 0.85)';
  });

  buttons.forEach((btn, i) => {
    if (!btn) return;
    btn.setAttribute('aria-current', i === active ? 'step' : 'false');
  });
}

export default function HowItWorksSection() {
  const pinRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const dotRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    paint(cardRefs.current, dotRefs.current, buttonRefs.current, 0);
    if (reduceMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: pin,
      start: 'top top',
      end: '+=220%',
      pin: true,
      pinSpacing: true,
      scrub: 1.15,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      refreshPriority: -1,
      onUpdate: (self) => {
        paint(cardRefs.current, dotRefs.current, buttonRefs.current, self.progress);
      },
    });

    triggerRef.current = trigger;
    paint(cardRefs.current, dotRefs.current, buttonRefs.current, trigger.progress);

    return () => {
      trigger.kill();
      triggerRef.current = null;
    };
  }, []);

  const goTo = (index: number) => {
    const trigger = triggerRef.current;
    if (!trigger) {
      paint(cardRefs.current, dotRefs.current, buttonRefs.current, index / (steps.length - 1));
      return;
    }
    const distance = trigger.end - trigger.start;
    const centers = [0.11, 0.49, 0.88];
    window.scrollTo({
      top: trigger.start + centers[index] * distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={pinRef}
      className="relative bg-[#f6f7f8] overflow-hidden border-t border-brand-stroke/40"
    >
      <div className="max-w-[80rem] mx-auto px-[5%] h-[100dvh] min-h-[620px] flex flex-col py-20 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-6 shrink-0">
          <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            Process
          </p>
          <h2 className="font-display text-[2.35rem] sm:text-5xl md:text-[3.25rem] font-medium text-brand-ink tracking-tight leading-[1.08]">
            How a home finds you
          </h2>
        </div>

        <div className="flex items-center justify-center gap-1 mb-6 shrink-0">
          {steps.map((step, i) => (
            <button
              key={step.number}
              type="button"
              ref={(node) => {
                buttonRefs.current[i] = node;
              }}
              onClick={() => goTo(i)}
              aria-label={`Show step ${step.number}: ${step.title}`}
              aria-current={i === 0 ? 'step' : 'false'}
              className="min-h-[40px] px-1.5 inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f7f8]"
            >
              <span
                ref={(node) => {
                  dotRefs.current[i] = node;
                }}
                className="block h-1.5 rounded-full transition-[width,background-color] duration-500"
                style={{
                  width: i === 0 ? 40 : 12,
                  backgroundColor: i === 0 ? '#163044' : 'rgba(184, 192, 198, 0.85)',
                }}
              />
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-h-0">
          {steps.map((step, i) => (
            <article
              key={step.number}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              aria-hidden={i === 0 ? undefined : true}
              className="absolute inset-0"
              style={{
                opacity: i === 0 ? 1 : 0,
                transform: 'translateY(0px)',
                pointerEvents: i === 0 ? 'auto' : 'none',
                willChange: 'opacity, transform',
              }}
            >
              <div className="h-full grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(20,25,29,0.07)]">
                <div className="relative min-h-[210px] md:min-h-0">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>
                <div className="flex flex-col justify-center px-7 py-8 md:px-12 md:py-12">
                  <div className="font-display text-brand-blue text-3xl md:text-4xl font-medium mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-display text-[1.85rem] md:text-[2.25rem] font-medium text-brand-ink mb-4 tracking-tight leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-brand-text-dark text-base md:text-lg leading-relaxed font-light max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
