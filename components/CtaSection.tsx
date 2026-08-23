'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05, rootMargin: '50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-brand-blue py-20 md:py-28 text-white overflow-hidden">
      <div
        className={`max-w-[48rem] mx-auto px-[5%] text-center transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8'
        }`}
      >
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold leading-tight mb-5 tracking-tight">
          Your Dream Home Awaits – Get Started Now
        </h2>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-white/95 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
          Are you ready to embark on your real estate journey? Whether you&apos;re buying, selling, investing, or simply exploring the market, we&apos;re here to make it happen for you. Discover how Saturn Estate can turn your real estate dreams into reality.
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
