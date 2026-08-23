'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent py-5 transition-all duration-300">
      <div className="max-w-[80rem] mx-auto px-[5%] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 transition-opacity hover:opacity-90">
          <Image
            src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248cedcc164cb317cf729_Logo_1.png"
            alt="Real Estatoe Logo"
            width={139}
            height={36}
            className="w-[139px] h-auto drop-shadow-md"
            priority
          />
        </Link>

        {/* Desktop Nav Links (Pure Transparent Background) */}
        <nav className="hidden md:flex items-center justify-center space-x-1 lg:space-x-3">
          <Link
            href="/"
            className="text-white px-3 py-1.5 text-[15px] font-normal transition-colors hover:text-brand-blue-tag drop-shadow"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-white px-3 py-1.5 text-[15px] font-normal transition-colors hover:text-brand-blue-tag drop-shadow"
          >
            About
          </Link>
          <Link
            href="/faq"
            className="text-white px-3 py-1.5 text-[15px] font-normal transition-colors hover:text-brand-blue-tag drop-shadow"
          >
            FAQ
          </Link>
          <Link
            href="/blog"
            className="text-white px-3 py-1.5 text-[15px] font-normal transition-colors hover:text-brand-blue-tag drop-shadow"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="text-white px-3 py-1.5 text-[15px] font-normal transition-colors hover:text-brand-blue-tag drop-shadow"
          >
            Contact
          </Link>
          <Link
            href="/list-your-place"
            className="text-white px-3 py-1.5 text-[15px] font-normal transition-colors hover:text-brand-blue-tag drop-shadow"
          >
            Add Listing
          </Link>
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <Link
            href="/listing"
            className="hidden sm:inline-flex items-center justify-center bg-white text-black hover:bg-white/90 text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200 shadow-lg hover:scale-105"
          >
            Browse Listing
          </Link>

          {/* Hamburger Button for Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 p-2 space-y-1.5 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <span
              className={`block w-6 h-0.5 bg-white drop-shadow transition-transform duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white drop-shadow transition-opacity duration-300 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white drop-shadow transition-transform duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-blue/95 backdrop-blur-xl border-b border-white/10 px-[5%] py-6 flex flex-col space-y-4 animate-slide-in-0-4s mt-3 shadow-2xl">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white text-base py-2 border-b border-white/10"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white text-base py-2 border-b border-white/10"
          >
            About
          </Link>
          <Link
            href="/faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white text-base py-2 border-b border-white/10"
          >
            FAQ
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white text-base py-2 border-b border-white/10"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white text-base py-2 border-b border-white/10"
          >
            Contact
          </Link>
          <Link
            href="/list-your-place"
            onClick={() => setMobileMenuOpen(false)}
            className="text-white text-base py-2 border-b border-white/10"
          >
            Add Listing
          </Link>
          <Link
            href="/listing"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center bg-white text-black font-semibold text-sm py-3 rounded-full mt-2"
          >
            Browse Listing
          </Link>
        </div>
      )}
    </header>
  );
}
