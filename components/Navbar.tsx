'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPastHeader, setIsPastHeader] = useState(false);

  useEffect(() => {
    const checkScrollPosition = () => {
      const heroThreshold = typeof window !== 'undefined' ? window.innerHeight * 3.2 : 2500;
      if (window.scrollY > heroThreshold) {
        setIsPastHeader(true);
      } else {
        setIsPastHeader(false);
      }
    };

    window.addEventListener('scroll', checkScrollPosition, { passive: true });
    window.addEventListener('resize', checkScrollPosition, { passive: true });
    checkScrollPosition();

    return () => {
      window.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', checkScrollPosition);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out pointer-events-none ${
        isPastHeader
          ? 'py-3 px-[3%]'
          : 'py-5 px-0 bg-transparent'
      }`}
    >
      <div
        className={`max-w-[80rem] mx-auto px-[5%] flex items-center justify-between transition-all duration-500 ease-out pointer-events-auto ${
          isPastHeader
            ? 'bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_10px_35px_rgba(0,0,0,0.07)] ring-1 ring-black/5 py-2.5 rounded-full'
            : 'bg-transparent py-0'
        }`}
      >
        {/* Saturn Estate Logo */}
        <Link href="/" className="flex-shrink-0 transition-opacity hover:opacity-90 flex items-center space-x-2.5 sm:space-x-3">
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0">
            <Image
              src="/images/saturn-logo.png"
              alt="Saturn Estate Logo"
              width={44}
              height={44}
              className={`w-full h-full object-contain transition-all duration-300 ${
                isPastHeader
                  ? 'filter invert brightness-50 contrast-125'
                  : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]'
              }`}
              priority
            />
          </div>
          <span className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${
            isPastHeader ? 'text-[#1d1d1f]' : 'text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]'
          }`}>
            Saturn Estate
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center justify-center space-x-1 lg:space-x-2">
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
            { name: 'FAQ', href: '/faq' },
            { name: 'Blog', href: '/blog' },
            { name: 'Contact', href: '/contact' },
            { name: 'Add Listing', href: '/list-your-place' },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className={`px-3.5 py-1.5 text-[14px] font-medium rounded-full transition-all duration-200 ${
                isPastHeader
                  ? 'text-[#1d1d1f] hover:text-brand-blue hover:bg-black/5'
                  : 'text-white hover:text-brand-blue-tag drop-shadow'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Link
            href="/listing"
            className={`hidden sm:inline-flex items-center justify-center text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200 shadow-md hover:scale-105 ${
              isPastHeader
                ? 'bg-brand-blue text-white hover:bg-brand-blue/90'
                : 'bg-white text-black hover:bg-white/90'
            }`}
          >
            Browse Listing
          </Link>

          {/* Hamburger Button for Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden flex flex-col justify-center items-center w-10 h-10 p-2 space-y-1.5 rounded-full transition-all focus:outline-none ${
              isPastHeader
                ? 'bg-black/5 hover:bg-black/10 text-black'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
            aria-label="Toggle navigation menu"
          >
            <span
              className={`block w-5 h-0.5 transition-transform duration-300 ${
                isPastHeader ? 'bg-black' : 'bg-white drop-shadow'
              } ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-5 h-0.5 transition-opacity duration-300 ${
                isPastHeader ? 'bg-black' : 'bg-white drop-shadow'
              } ${mobileMenuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-5 h-0.5 transition-transform duration-300 ${
                isPastHeader ? 'bg-black' : 'bg-white drop-shadow'
              } ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden mx-[3%] mt-3 px-6 py-6 rounded-2xl flex flex-col space-y-3 animate-slide-in-0-4s shadow-2xl transition-all duration-300 pointer-events-auto ${
            isPastHeader
              ? 'bg-white/90 backdrop-blur-2xl border border-white/80 text-black'
              : 'bg-black/80 backdrop-blur-2xl border border-white/15 text-white'
          }`}
        >
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
            { name: 'FAQ', href: '/faq' },
            { name: 'Blog', href: '/blog' },
            { name: 'Contact', href: '/contact' },
            { name: 'Add Listing', href: '/list-your-place' },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium py-2.5 border-b transition-colors ${
                isPastHeader
                  ? 'text-black border-black/5 hover:text-brand-blue'
                  : 'text-white border-white/10 hover:text-brand-blue-tag'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/listing"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center bg-brand-blue text-white font-semibold text-sm py-3 rounded-full mt-2 shadow-lg hover:bg-brand-blue/90"
          >
            Browse Listing
          </Link>
        </div>
      )}
    </header>
  );
}
