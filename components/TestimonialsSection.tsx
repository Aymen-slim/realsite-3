'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const testimonials = [
  {
    quote:
      'They found the house before we knew how to describe it. The process was unhurried, precise, and entirely without theater.',
    name: 'John Ellery',
    location: 'New York',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3a4ef7a6f93206b6a_Team_Avatar_5.jpg',
  },
  {
    quote:
      'I asked for a rental that felt like a home, not a placeholder. They listened — and the apartment still feels chosen, not assigned.',
    name: 'Maria Hale',
    location: 'San Francisco',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae394ac97f31bf16bed_Team_Avatar_3.jpg',
  },
  {
    quote:
      'Selling was handled with unusual care. The market work was sharp; the communication never once felt like a campaign.',
    name: 'Sarah Lang',
    location: 'San Diego',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3d4a92133be87a9fa_Team_Avatar_4.jpg',
  },
  {
    quote:
      'Their negotiation was quiet and effective. I was informed, never managed. The house sold on the terms we hoped for.',
    name: 'Whitney Keene',
    location: 'Michigan',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae301945334e6174f7d_Team_Avatar_1.jpg',
  },
  {
    quote:
      'Patient with our questions, exact with the market. We are in the house now — and it still feels like the only possible one.',
    name: 'David Moreau',
    location: 'New York',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3a4ef7a6f93206b6a_Team_Avatar_5.jpg',
  },
  {
    quote:
      'They understood the family house as more than a listing. The outcome was generous, and the process never once felt extractive.',
    name: 'Susan Calder',
    location: 'Dallas',
    avatar:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae37c23f39276c3ccbd_Team_Avatar_6.jpg',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#f4f6f7] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        <div
          className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
          }`}
        >
          <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            Clients
          </p>
          <h2 className="font-display text-[2.35rem] sm:text-5xl md:text-[3.25rem] font-medium text-brand-ink tracking-tight leading-[1.08]">
            In their words
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((item, idx) => (
            <div
              key={item.name}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className={`rounded-3xl p-7 md:p-8 bg-white border border-white flex flex-col justify-between transition-all duration-700 ease-out hover:shadow-[0_16px_40px_rgba(20,25,29,0.08)] hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <p className="font-display text-[1.28rem] leading-snug text-brand-ink mb-8 font-normal">
                “{item.quote}”
              </p>

              <div className="flex items-center space-x-3.5 pt-5 border-t border-brand-stroke/50">
                <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    width={44}
                    height={44}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-ink text-sm">{item.name}</h4>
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
