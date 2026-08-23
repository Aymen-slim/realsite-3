'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const listings = [
  {
    tag: 'Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_Realestatoe_7.jpg',
    address: '789 Skyline Avenue, Chicago, IL 60601',
    title: 'Penthouse for Rent in Chicago',
    description:
      'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$7,000 / Month',
    rooms: '3',
    baths: '3',
    sqft: '3000',
    slug: 'penthouse-for-rent-in-chicago',
  },
  {
    tag: 'Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d82f7aa5558d08706f4d_Thumbnail_Realestatoe_5.jpg',
    address: '567 Market, San Francisco, CA 94103',
    title: 'Retreat for Rent in Lake Tahoe',
    description:
      'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$4,000 / Month',
    rooms: '2',
    baths: '2',
    sqft: '2200',
    slug: 'retreat-for-rent-in-lake-tahoe',
  },
  {
    tag: 'Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d7d7a22f3b10ad024842_Thumbnail_Realestatoe_4.jpg',
    address: '567 Street, San Francisco, CA 94103',
    title: 'Apartment for Rent in San Francisco',
    description:
      'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$3,500 / Month',
    rooms: '2',
    baths: '2',
    sqft: '1300',
    slug: 'apartment-for-rent-in-san-francisco',
  },
];

export default function RecentListingsSection() {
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

      // Cards Stagger Animation
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          y: 50,
          opacity: 0,
          scale: 0.96,
          stagger: 0.18,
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
        <div ref={headerRef} className="mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-[36px] font-bold text-[#1d1d1f] tracking-tight">
            Recent Listing
          </h2>
        </div>

        {/* Listings Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {listings.map((listing, idx) => (
            <Link
              key={idx}
              href={`/listing/${listing.slug}`}
              className="group block border border-brand-stroke/70 rounded-2xl p-4 bg-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-brand-blue/30"
            >
              {/* Card Image Wrapper */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-gray-100">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-black text-xs font-semibold px-3.5 py-1 rounded-md shadow-md">
                  {listing.tag}
                </span>
              </div>

              {/* Card Content */}
              <div className="text-brand-text-dark text-xs sm:text-sm mb-1 font-normal">
                {listing.address}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#1d1d1f] group-hover:text-brand-blue transition-colors mb-2">
                {listing.title}
              </h3>
              <p className="text-brand-text-dark text-sm leading-relaxed line-clamp-2 mb-4">
                {listing.description}
              </p>

              {/* Price */}
              <div className="text-lg font-bold text-[#1d1d1f] mb-4">
                {listing.price}
              </div>

              {/* Specs Footer */}
              <div className="pt-3 border-t border-brand-stroke/60 flex items-center gap-3 text-xs sm:text-sm text-brand-text-dark font-medium">
                <div className="flex items-center gap-1">
                  <span>{listing.rooms}</span>
                  <span>Rooms</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-tag" />
                <div className="flex items-center gap-1">
                  <span>{listing.baths}</span>
                  <span>Baths</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-tag" />
                <div className="flex items-center gap-1">
                  <span>{listing.sqft}</span>
                  <span>Sq Ft</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-14 md:mt-20 text-center">
          <Link
            href="/listing"
            className="inline-flex items-center justify-center bg-brand-blue-tag/80 hover:bg-brand-blue text-black hover:text-white text-sm font-semibold px-9 py-3.5 rounded-full transition-all duration-300 shadow-md hover:scale-105"
          >
            View all
          </Link>
        </div>
      </div>
    </section>
  );
}
