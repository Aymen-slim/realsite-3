'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const blogs = [
  {
    title: 'Renovations that actually lift a home’s value',
    category: 'Property',
    readTime: '7 min',
    excerpt:
      'The work that changes how a house is felt — and what a buyer will pay for that feeling.',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_Realestatoe_12.jpg',
    slug: 'boost-your-home-value-with-these-renovation-ideas',
  },
  {
    title: 'A first map for real estate investing',
    category: 'Investment',
    readTime: '6 min',
    excerpt:
      'Cash flow, appreciation, and the few numbers that matter before you write an offer.',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523900ebea7372ec0322796_Thumbnail_Realestatoe_11.jpg',
    slug: 'investing-in-real-estate-a-beginners-guide',
  },
  {
    title: 'Notes for first-time buyers',
    category: 'Guidance',
    readTime: '5 min',
    excerpt:
      'Pre-approval, inspections, and the reserves people forget until it is too late.',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523898daeeb16df64803930_Thumbnail_Realestatoe_10.jpg',
    slug: 'top-10-tips-for-first-time-homebuyers',
  },
];

export default function BlogSection() {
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
    <section ref={sectionRef} className="bg-white py-24 md:py-32 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        <div
          className={`flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
          }`}
        >
          <div className="max-w-xl">
            <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
              Journal
            </p>
            <h2 className="font-display text-[2.35rem] sm:text-5xl md:text-[3.15rem] font-medium text-brand-ink tracking-tight leading-[1.08]">
              Notes from the field
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden md:inline-flex text-sm font-semibold text-brand-navy hover:text-brand-blue transition-colors"
          >
            All articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <article
              key={blog.slug}
              style={{ transitionDelay: `${idx * 110}ms` }}
              className={`group transition-all duration-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Link
                href={`/post/${blog.slug}`}
                className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-4"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-gray-100">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-brand-blue font-semibold text-xs tracking-wide uppercase">
                    {blog.category}
                  </span>
                  <span className="text-brand-text-dark text-xs">{blog.readTime}</span>
                </div>
                <h3 className="font-display text-[1.55rem] font-medium text-brand-ink group-hover:text-brand-navy transition-colors mb-2 leading-snug">
                  {blog.title}
                </h3>
                <p className="text-brand-text-dark text-sm leading-relaxed mb-4 font-light">
                  {blog.excerpt}
                </p>
                <span className="inline-flex items-center text-sm font-semibold text-brand-ink">
                  Read
                  <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 md:hidden text-center">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center bg-brand-navy text-white text-sm font-semibold px-8 py-3.5 rounded-full"
          >
            View all articles
          </Link>
        </div>
      </div>
    </section>
  );
}
