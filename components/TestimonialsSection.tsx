'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const testimonials = [
  {
    quote:
      '"We couldn\'t have asked for a better experience with Real Estatoe. Their expertise and dedication made our home-buying process smooth and stress-free. They found us our dream home and negotiated a great deal. Highly recommended!"',
    name: 'John',
    location: 'Lives in New York',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3a4ef7a6f93206b6a_Team_Avatar_5.jpg',
  },
  {
    quote:
      '"I can\'t thank Real Estatoe enough for helping me find the perfect rental property. They listened to my preferences and found me a beautiful apartment within my budget. Their attention to detail and commitment to customer satisfaction truly stand out."',
    name: 'Maria H',
    location: 'Lives in San Fransico',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae394ac97f31bf16bed_Team_Avatar_3.jpg',
  },
  {
    quote:
      '"I recently sold my property with Real Estatoe, and I was impressed by their professionalism and market knowledge. They went above and beyond to showcase my home and secure a quick sale at a great price. Thank you!"',
    name: 'Sarah L',
    location: 'Lives in San Diego',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3d4a92133be87a9fa_Team_Avatar_4.jpg',
  },
  {
    quote:
      '"Selling my property through Real Estatoe was a breeze. Their team\'s marketing strategies and negotiation skills were impressive. I was kept informed at every step, and my property sold quickly. I highly recommend their services."',
    name: 'Whitney K',
    location: 'Lives in Michigan',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae301945334e6174f7d_Team_Avatar_1.jpg',
  },
  {
    quote:
      '"Working with Real Estatoe was a pleasure from start to finish. Their agents were attentive to our needs, patient with our questions, and provided valuable insights into the local market. We\'re now happily settled in our new home, all thanks to them."',
    name: 'David',
    location: 'Lives in New York',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3a4ef7a6f93206b6a_Team_Avatar_5.jpg',
  },
  {
    quote:
      '"We had a fantastic experience with Real Estatoe when selling our family home. Their knowledge of the local market was invaluable, and their dedication to getting us the best deal was evident throughout the process. We couldn\'t be happier with the outcome."',
    name: 'Susan',
    location: 'Lives in Dallas',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae37c23f39276c3ccbd_Team_Avatar_6.jpg',
  },
];

export default function TestimonialsSection() {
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

      // Cards Stagger Animation with subtle blur-to-clear effect
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          y: 40,
          opacity: 0,
          scale: 0.96,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 md:py-28 border-t border-brand-stroke/30 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold text-[#1d1d1f] mb-3 tracking-tight">
            Customer testimonials
          </h2>
          <p className="text-brand-text-dark text-base md:text-lg">
            Lets take a look at what customer has to say about us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="border border-brand-stroke/60 rounded-2xl p-7 md:p-8 bg-white flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:-translate-y-1.5 hover:border-brand-blue/30"
            >
              {/* Quote */}
              <p className="text-sm md:text-[15px] leading-relaxed text-[#1d1d1f] mb-6 font-normal">
                {item.quote}
              </p>

              {/* Client Info */}
              <div className="flex items-center space-x-3.5 pt-4 border-t border-brand-stroke/40">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-brand-stroke/50">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#1d1d1f] text-sm">
                    {item.name}
                  </h4>
                  <p className="text-xs text-brand-text-dark">{item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
