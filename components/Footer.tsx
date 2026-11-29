'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-white border-t border-brand-stroke/70 pt-16 md:pt-20 pb-10">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
          <div className="lg:col-span-5 max-w-md">
            <Link href="/" className="inline-flex items-center space-x-2.5 sm:space-x-3 mb-6">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0">
                <Image
                  src="/images/saturn-logo.png"
                  alt="Saturn Estate"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain filter invert brightness-50 contrast-125"
                />
              </div>
              <span className="font-display text-[1.7rem] font-medium tracking-tight text-brand-ink leading-none">
                Saturn Estate
              </span>
            </Link>

            <p className="text-brand-text-dark text-sm sm:text-[15px] mb-6 font-light leading-relaxed">
              Occasional notes on residences, cities, and the work of finding a home. No noise.
            </p>

            {submitted ? (
              <div
                aria-live="polite"
                className="bg-[#eef6f1] border border-[#cfe3d6] text-[#24543a] p-4 rounded-2xl text-sm mb-4"
              >
                Received. We will write only when there is something worth opening.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  required
                  className="flex-1 px-4 py-2.5 text-sm rounded-full border border-brand-stroke bg-[#f7f8f9] focus:outline-none focus:border-brand-blue focus:bg-white focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
                />
                <button
                  type="submit"
                  className="bg-brand-navy text-white hover:bg-brand-blue font-semibold text-sm px-6 py-2.5 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="text-xs text-brand-text-dark leading-relaxed font-light">
              By subscribing you agree to our{' '}
              <Link href="/privacy-policy" className="underline hover:text-brand-ink">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-brand-ink text-sm tracking-wide mb-4">Studio</h4>
              <ul className="space-y-3 text-sm text-brand-text-dark">
                <li>
                  <Link href="/" className="hover:text-brand-ink transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/listing" className="hover:text-brand-ink transition-colors">
                    Residences
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-brand-ink transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/list-your-place" className="hover:text-brand-ink transition-colors">
                    List a Property
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-brand-ink transition-colors">
                    Journal
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-brand-ink transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-brand-ink transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-brand-ink text-sm tracking-wide mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-brand-text-dark">
                <li>
                  <Link href="/privacy-policy" className="hover:text-brand-ink transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-of-service" className="hover:text-brand-ink transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/utility-pages/style-guide" className="hover:text-brand-ink transition-colors">
                    Style Guide
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-brand-ink text-sm tracking-wide mb-4">Follow</h4>
              <ul className="space-y-3 text-sm text-brand-text-dark">
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-ink transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-brand-ink transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-ink transition-colors">
                    X
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-brand-stroke/80 mb-7" />

        <div className="flex flex-col-reverse md:flex-row items-center justify-between text-xs sm:text-sm text-brand-text-dark gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} Saturn Estate. All rights reserved.</span>
            <span aria-hidden="true" className="text-brand-stroke-dark">·</span>
            <span>
              Built by{' '}
              <a
                href="https://flowdigital.space/index-fr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-ink hover:text-brand-blue underline decoration-brand-stroke underline-offset-4 hover:decoration-brand-blue transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
              >
                Flow
              </a>
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <Link
              href="/privacy-policy"
              className="hover:text-brand-ink transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              Privacy
            </Link>
            <Link
              href="/terms-of-service"
              className="hover:text-brand-ink transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
