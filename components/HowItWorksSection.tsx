'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    number: '01',
    title: 'Inquire and Inspire',
    description:
      'Take the first step in securing your ideal rental or property by reaching out to us. Your dream property awaits.',
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cd4a92133be876b45_Image_1.jpg',
    alt: 'Team discussing real estate',
  },
  {
    number: '02',
    title: 'Guided Tours, Your Way',
    description:
      'Let us be your personal tour guide, arranging property viewings tailored to your schedule and preferences.',
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9c496b7b6fa1c9e9c2_Image_2.jpg',
    alt: 'Modern building interior',
  },
  {
    number: '03',
    title: 'Sealing the Deal, Your Style',
    description:
      "Once you've found your perfect property, we'll handle the details, making it yours in a breeze.",
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cbc8918ca54677bbb_Image_3.jpg',
    alt: 'Real estate closing and key handover',
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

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

      // Individual Step Parallax / Reveal Animations
      stepRefs.current.forEach((stepEl, idx) => {
        if (!stepEl) return;
        const textCol = stepEl.querySelector('.step-text');
        const imgCol = stepEl.querySelector('.step-image');

        if (textCol) {
          gsap.from(textCol, {
            scrollTrigger: {
              trigger: stepEl,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            x: idx % 2 === 0 ? -40 : 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
          });
        }

        if (imgCol) {
          gsap.from(imgCol, {
            scrollTrigger: {
              trigger: stepEl,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            scale: 0.9,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 md:py-28 overflow-hidden border-t border-brand-stroke/30">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold text-[#1d1d1f] mb-4 tracking-tight">
            How it works
          </h2>
          <p className="text-brand-text-dark text-base md:text-lg">
            Concise overview of the process involved in buying or selling a property
          </p>
        </div>

        {/* Steps List */}
        <div className="space-y-20 md:space-y-32">
          {steps.map((step, idx) => (
            <div
              key={idx}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-20 items-center"
            >
              <div className={`step-text max-w-md ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="text-brand-blue text-2xl md:text-3xl font-mono font-bold mb-3">
                  {step.number}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#1d1d1f] mb-4 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-brand-text-dark text-base md:text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div
                className={`step-image w-full overflow-hidden rounded-2xl shadow-xl transition-shadow duration-500 hover:shadow-2xl ${
                  idx % 2 === 1 ? 'md:order-1' : ''
                }`}
              >
                <div className="relative overflow-hidden group">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    width={1232}
                    height={800}
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
