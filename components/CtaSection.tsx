'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-brand-navy py-24 md:py-32 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.12),transparent_55%)]" />
      <div
        className={`relative max-w-[46rem] mx-auto px-[5%] text-center transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 className="font-display text-[2.5rem] sm:text-5xl md:text-[3.4rem] font-medium leading-[1.08] mb-10 tracking-tight">
          The house is already waiting.
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/listing"
            className="inline-flex items-center justify-center bg-white text-brand-ink hover:bg-white/90 text-sm font-semibold px-8 py-3.5 rounded-full transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
          >
            Browse Residences
          </Link>
          <Link
            href="/list-your-place"
            className="inline-flex items-center justify-center bg-white/10 text-white border border-white/20 hover:bg-white hover:text-brand-ink text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
          >
            List a Property
          </Link>
        </div>
      </div>
    </section>
  );
}
