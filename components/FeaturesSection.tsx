'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce6255a39c3d816eca_Propert.png',
    title: 'Location',
    description:
      'Our properties are strategically located in vibrant neighborhoods, ensuring easy access to local attractions, dining, and for a convenient and exciting lifestyle.',
  },
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ced4a92133be2b0e22_Location.png',
    title: 'Property Type',
    description:
      'Discover our diverse range of properties, from modern urban apartments to cozy countryside cottages, each designed to cater to your unique preferences and needs.',
  },
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce144ef340ccbc1799_Amentities.png',
    title: 'Amentities',
    description:
      'Elevate your living experience with our top-notch amenities, including fitness centers, communal spaces, designed to make your stay comfortable and enjoyable.',
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(headerRef.current, {
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Feature Cards Stagger Animation
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          y: 50,
          opacity: 0,
          scale: 0.95,
          stagger: 0.2,
          duration: 0.9,
          ease: 'power3.out',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-[36px] font-bold text-[#1d1d1f] tracking-tight">
            Diverse Properties, Infinite Possibilities
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-500 hover:bg-slate-50/80 hover:shadow-xl hover:-translate-y-1.5 border border-transparent hover:border-black/5"
            >
              <div className="mb-6 p-4 rounded-2xl bg-brand-bg-gray/50 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-3 group-hover:text-brand-blue transition-colors">
                {feature.title}
              </h3>
              <p className="text-brand-text-dark text-[15px] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
