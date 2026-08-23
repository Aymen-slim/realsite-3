'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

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
    <section ref={sectionRef} className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-14 md:mb-20 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-[36px] font-bold text-[#1d1d1f] tracking-tight">
            Diverse Properties, Infinite Possibilities
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, idx) => (
            <div
              key={idx}
              style={{ transitionDelay: `${idx * 150}ms` }}
              className={`group flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-700 ease-out hover:bg-slate-50/80 hover:shadow-xl hover:-translate-y-1.5 border border-transparent hover:border-black/5 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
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
