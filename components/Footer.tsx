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
    <footer className="bg-white border-t border-brand-stroke pt-16 md:pt-20 pb-12">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
          {/* Left Column (Newsletter) */}
          <div className="lg:col-span-5 max-w-md">
            <Link href="/" className="inline-flex items-center space-x-2.5 sm:space-x-3 mb-6">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0">
                <Image
                  src="/images/saturn-logo.png"
                  alt="Saturn Estate Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain filter invert brightness-50 contrast-125"
                />
              </div>
              <span className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
                Saturn Estate
              </span>
            </Link>

            <p className="text-brand-text-dark text-sm sm:text-base mb-6">
              Join our newsletter to stay up to date on features and releases.
            </p>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg text-sm mb-4">
                Thank you! Your submission has been received!
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-2.5 text-sm rounded-lg border border-brand-stroke focus:outline-none focus:border-brand-blue"
                />
                <button
                  type="submit"
                  className="bg-brand-blue-tag text-black hover:bg-brand-blue hover:text-white font-medium text-sm px-6 py-2.5 rounded-full transition-all duration-200"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="text-xs text-brand-text-dark leading-relaxed">
              By subscribing you agree to with our{' '}
              <Link href="/privacy-policy" className="underline hover:text-black">
                Privacy Policy
              </Link>{' '}
              and provide consent to receive updates from our company.
            </p>
          </div>

          {/* Right Columns (Links) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Column 1: Pages */}
            <div>
              <h4 className="font-semibold text-black text-base mb-4">Pages</h4>
              <ul className="space-y-3 text-sm text-brand-text-dark">
                <li>
                  <Link href="/" className="hover:text-black transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/listing" className="hover:text-black transition-colors">
                    Browse Listing
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-black transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-black transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/list-your-place" className="hover:text-black transition-colors">
                    List Your Place
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-black transition-colors">
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-black transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Admin */}
            <div>
              <h4 className="font-semibold text-black text-base mb-4">Admin</h4>
              <ul className="space-y-3 text-sm text-brand-text-dark">
                <li>
                  <Link href="/utility-pages/style-guide" className="hover:text-black transition-colors">
                    Style Guide
                  </Link>
                </li>
                <li>
                  <Link href="/utility-pages/license" className="hover:text-black transition-colors">
                    License
                  </Link>
                </li>
                <li>
                  <Link href="/utility-pages/instruction" className="hover:text-black transition-colors">
                    Instruction
                  </Link>
                </li>
                <li>
                  <Link href="/401" className="hover:text-black transition-colors">
                    Password
                  </Link>
                </li>
                <li>
                  <Link href="/404" className="hover:text-black transition-colors">
                    404
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Follow us */}
            <div>
              <h4 className="font-semibold text-black text-base mb-4">Follow us</h4>
              <ul className="space-y-3 text-sm text-brand-text-dark">
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2.5 hover:text-black transition-colors"
                  >
                    <Image
                      src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ced4a92133be2b0e4c_Facebook.png"
                      alt="Facebook"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                    <span>Facebook</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2.5 hover:text-black transition-colors"
                  >
                    <Image
                      src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248cef150b9298aaf3ca4_Instagram.png"
                      alt="Instagram"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2.5 hover:text-black transition-colors"
                  >
                    <Image
                      src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce6255a39c3d816eef_LinkedIn.png"
                      alt="LinkedIn"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                    <span>Linked In</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2.5 hover:text-black transition-colors"
                  >
                    <Image
                      src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248cfd14bf95324645f1b_X.png"
                      alt="X / Twitter"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                    <span>Twitter</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2.5 hover:text-black transition-colors"
                  >
                    <Image
                      src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248cecb2aec6e4e88e6c4_Youtube.png"
                      alt="YouTube"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                    <span>Youtube</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-brand-stroke mb-8" />

        {/* Bottom Legal & Credits */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between text-xs sm:text-sm text-brand-text-dark gap-4">
          <div>
            Made by{' '}
            <a
              href="https://flowdigital.site/"
              target="_blank"
              rel="noreferrer"
              className="text-black font-semibold hover:underline"
            >
              Flow
            </a>
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/privacy-policy" className="hover:text-black transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-black transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
