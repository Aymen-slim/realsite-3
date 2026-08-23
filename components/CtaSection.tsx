'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.94,
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-brand-blue py-20 md:py-28 text-white overflow-hidden">
      <div ref={contentRef} className="max-w-[48rem] mx-auto px-[5%] text-center">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold leading-tight mb-5 tracking-tight">
          Your Dream Home Awaits – Get Started Now
        </h2>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-white/95 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
          Are you ready to embark on your real estate journey? Whether you&apos;re buying, selling, investing, or simply exploring the market, we&apos;re here to make it happen for you. Discover how Real Estatoe can turn your real estate dreams into reality.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/listing"
            className="inline-flex items-center justify-center bg-white text-black hover:bg-white/90 text-base font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
          >
            Browse Property
          </Link>
          <Link
            href="/list-your-place"
            className="inline-flex items-center justify-center bg-white/15 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-black text-base font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
          >
            Add Listing
          </Link>
        </div>
      </div>
    </section>
  );
}
