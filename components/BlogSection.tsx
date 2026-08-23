'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const blogs = [
  {
    title: 'Boost your home Value with These Renovation Ideas',
    category: 'Property',
    readTime: '7 min read',
    excerpt:
      "Planning to sell your home? Saturn Estate offers valuable insights into home renovations that can significantly increase your property's value",
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_SaturnEstate_12.jpg',
    slug: 'boost-your-home-value-with-these-renovation-ideas',
  },
  {
    title: "Investing in Real Estate: A Beginner's Guide",
    category: 'Investment',
    readTime: '6 min read',
    excerpt:
      "Our experts at Saturn Estate share their top 10 tips to help first-time homebuyers navigate the process with confidence. From budgeting to negotiating, we've got you covered.",
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523900ebea7372ec0322796_Thumbnail_SaturnEstate_11.jpg',
    slug: 'investing-in-real-estate-a-beginners-guide',
  },
  {
    title: 'Top 10 Tips for First-Time Homebuyers',
    category: 'Tips',
    readTime: '5 min read',
    excerpt:
      "Our experts at Saturn Estate share their top 10 tips to help first-time homebuyers navigate the process with confidence. From budgeting to negotiating, we've got you covered.",
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523898daeeb16df64803930_Thumbnail_SaturnEstate_10.jpg',
    slug: 'top-10-tips-for-first-time-homebuyers',
  },
];

export default function BlogSection() {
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
    <section ref={sectionRef} className="bg-white py-20 md:py-28 border-t border-brand-stroke/30 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 md:mb-20 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold text-[#1d1d1f] mb-3 tracking-tight">
            Latest Blogs
          </h2>
          <p className="text-brand-text-dark text-base md:text-lg">
            Checkout our Latest blogs. Tips and Insight on Real Estate
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <article
              key={idx}
              style={{ transitionDelay: `${idx * 150}ms` }}
              className={`group flex flex-col justify-between p-4 rounded-2xl transition-all duration-700 ease-out hover:bg-slate-50/80 hover:shadow-xl ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div>
                {/* Image */}
                <Link
                  href={`/post/${blog.slug}`}
                  className="block relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-gray-100 shadow-md"
                >
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                </Link>

                {/* Category & Read Time */}
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-brand-blue font-semibold text-sm">
                    {blog.category}
                  </span>
                  <span className="text-brand-text-dark text-xs font-medium">
                    {blog.readTime}
                  </span>
                </div>

                {/* Title */}
                <Link href={`/post/${blog.slug}`}>
                  <h3 className="text-lg md:text-xl font-bold text-[#1d1d1f] group-hover:text-brand-blue transition-colors mb-3 leading-snug">
                    {blog.title}
                  </h3>
                </Link>

                {/* Excerpt */}
                <p className="text-brand-text-dark text-sm leading-relaxed mb-6">
                  {blog.excerpt}
                </p>
              </div>

              {/* Read More Link */}
              <div>
                <Link
                  href={`/post/${blog.slug}`}
                  className="inline-flex items-center text-sm font-semibold text-[#1d1d1f] group-hover:text-brand-blue transition-colors"
                >
                  <span>Read more</span>
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div
          className={`mt-14 md:mt-20 text-center transition-all duration-700 ease-out delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <Link
            href="/blog"
            className="inline-flex items-center justify-center bg-brand-blue-tag/80 hover:bg-brand-blue text-black hover:text-white text-sm font-semibold px-9 py-3.5 rounded-full transition-all duration-300 shadow-md hover:scale-105"
          >
            View all
          </Link>
        </div>
      </div>
    </section>
  );
}
