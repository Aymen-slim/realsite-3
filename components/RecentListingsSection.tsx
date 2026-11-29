'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const listings = [
  {
    tag: 'For Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_Realestatoe_7.jpg',
    address: '789 Skyline Avenue, Chicago',
    title: 'Skyline Penthouse, Chicago',
    description:
      'A three-bedroom aerie above the lake, with a wraparound terrace and rooms composed for evening light.',
    price: '$7,000 / month',
    rooms: '3',
    baths: '3',
    sqft: '3,000',
    slug: 'penthouse-for-rent-in-chicago',
  },
  {
    tag: 'For Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d82f7aa5558d08706f4d_Thumbnail_Realestatoe_5.jpg',
    address: 'Lake Tahoe, California',
    title: 'Forest Retreat, Lake Tahoe',
    description:
      'Glass walls toward the pines, radiant stone floors, and a private terrace for still winter mornings.',
    price: '$4,000 / month',
    rooms: '2',
    baths: '2',
    sqft: '2,200',
    slug: 'retreat-for-rent-in-lake-tahoe',
  },
  {
    tag: 'For Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d7d7a22f3b10ad024842_Thumbnail_Realestatoe_4.jpg',
    address: '567 Market Street, San Francisco',
    title: 'Residence, San Francisco',
    description:
      'A considered two-bedroom in the city — high ceilings, a quiet plan, and a view that holds the evening.',
    price: '$3,500 / month',
    rooms: '2',
    baths: '2',
    sqft: '1,300',
    slug: 'apartment-for-rent-in-san-francisco',
  },
];

export default function RecentListingsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-24 md:py-32 border-t border-brand-stroke/40 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        <div
          className={`mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
          }`}
        >
          <div>
            <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
              Residences
            </p>
            <h2 className="font-display text-[2.35rem] sm:text-5xl md:text-[3.15rem] font-medium text-brand-ink tracking-tight leading-[1.08]">
              Recently arrived
            </h2>
          </div>
          <Link
            href="/listing"
            className="hidden md:inline-flex text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors"
          >
            View the full collection →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {listings.map((listing, idx) => (
            <Link
              key={listing.slug}
              href={`/listing/${listing.slug}`}
              style={{ transitionDelay: `${idx * 110}ms` }}
              className={`group block rounded-3xl p-3 bg-[#f7f8f9] border border-transparent transition-all duration-700 ease-out hover:bg-white hover:shadow-[0_22px_55px_rgba(20,25,29,0.1)] hover:-translate-y-1.5 hover:border-brand-stroke focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-gray-100">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-brand-ink text-[11px] tracking-wide uppercase font-semibold px-3 py-1 rounded-full">
                  {listing.tag}
                </span>
              </div>

              <div className="px-2 pb-3">
                <div className="text-brand-text-dark text-xs mb-1.5 font-medium tracking-wide">
                  {listing.address}
                </div>
                <h3 className="font-display text-[1.45rem] font-medium text-brand-ink group-hover:text-brand-navy transition-colors mb-2 leading-snug">
                  {listing.title}
                </h3>
                <p className="text-brand-text-dark text-sm leading-relaxed line-clamp-2 mb-5 font-light">
                  {listing.description}
                </p>

                <div className="font-display text-[1.45rem] font-medium text-brand-ink mb-4">
                  {listing.price}
                </div>

                <div className="pt-3 border-t border-brand-stroke/70 flex items-center gap-3 text-xs text-brand-text-dark font-medium">
                  <span>{listing.rooms} Beds</span>
                  <span className="w-1 h-1 rounded-full bg-brand-blue-tag" />
                  <span>{listing.baths} Baths</span>
                  <span className="w-1 h-1 rounded-full bg-brand-blue-tag" />
                  <span>{listing.sqft} Sq Ft</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div
          className={`mt-12 md:hidden text-center transition-all duration-700 ease-out delay-200 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Link
            href="/listing"
            className="inline-flex items-center justify-center bg-brand-navy hover:bg-brand-blue text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-colors"
          >
            View all residences
          </Link>
        </div>
      </div>
    </section>
  );
}
