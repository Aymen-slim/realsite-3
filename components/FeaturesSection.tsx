'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const features = [
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce6255a39c3d816eca_Propert.png',
    title: 'Place',
    description:
      'Waterfront streets, quiet enclaves, and city edges with a view. Every address is chosen for how it lives — not only how it looks on a map.',
  },
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ced4a92133be2b0e22_Location.png',
    title: 'Form',
    description:
      'Villas, penthouses, and private estates. Distinct silhouettes, one standard: rooms that feel inevitable the moment you enter them.',
  },
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce144ef340ccbc1799_Amentities.png',
    title: 'Amenity',
    description:
      'Private docks, sky lounges, wellness rooms, and staffed arrival. Comfort arranged so it never announces itself.',
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-32 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        <div
          className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
          }`}
        >
          <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            The Collection
          </p>
          <h2 className="font-display text-[2.35rem] sm:text-5xl md:text-[3.25rem] font-medium text-brand-ink tracking-tight leading-[1.08]">
            Many residences. One measure of quiet luxury.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, idx) => (
            <div
              key={feature.title}
              style={{ transitionDelay: `${idx * 120}ms` }}
              className={`group flex flex-col items-start text-left p-8 md:p-9 rounded-3xl border border-brand-stroke/70 bg-[#f7f8f9] transition-all duration-700 ease-out hover:bg-white hover:shadow-[0_18px_50px_rgba(20,25,29,0.08)] hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="mb-7 p-3.5 rounded-2xl bg-white border border-brand-stroke/60 transition-transform duration-500 group-hover:-translate-y-0.5">
                <Image
                  src={feature.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="w-11 h-11 object-contain"
                />
              </div>
              <h3 className="font-display text-[1.7rem] font-medium text-brand-ink mb-3 leading-none">
                {feature.title}
              </h3>
              <p className="text-brand-text-dark text-[15px] leading-relaxed font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
