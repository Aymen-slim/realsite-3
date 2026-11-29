'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Residences', href: '/listing' },
  { name: 'Journal', href: '/blog' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

const VIDEO_HERO_ROUTES = new Set(['/', '/about']);

export default function Navbar() {
  const pathname = usePathname();
  const hasVideoHero = VIDEO_HERO_ROUTES.has(pathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(!hasVideoHero);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (!hasVideoHero) {
      setIsSolid(true);
      return;
    }

    const update = () => {
      const pin = document.querySelector<HTMLElement>('[data-hero-pin]');
      if (pin) {
        setIsSolid(pin.getBoundingClientRect().bottom < 96);
        return;
      }
      setIsSolid(window.scrollY > window.innerHeight * 3.2);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [hasVideoHero, pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const linkActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out pointer-events-none ${
        isSolid ? 'py-3 px-[3%]' : 'py-5 px-0 bg-transparent'
      }`}
    >
      <div
        className={`max-w-[80rem] mx-auto px-[5%] flex items-center justify-between transition-all duration-500 ease-out pointer-events-auto ${
          isSolid
            ? 'bg-white/85 backdrop-blur-2xl border border-white/70 shadow-[0_10px_40px_rgba(20,25,29,0.08)] ring-1 ring-black/[0.04] py-2.5 rounded-full'
            : 'bg-transparent py-0'
        }`}
      >
        <Link
          href="/"
          className={`flex-shrink-0 flex items-center space-x-2.5 sm:space-x-3 group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            isSolid
              ? 'focus-visible:ring-brand-navy focus-visible:ring-offset-white'
              : 'focus-visible:ring-white focus-visible:ring-offset-[#081018]'
          }`}
        >
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0">
            <Image
              src="/images/saturn-logo.png"
              alt="Saturn Estate"
              width={44}
              height={44}
              className={`w-full h-full object-contain transition-all duration-300 ${
                isSolid
                  ? 'filter invert brightness-50 contrast-125'
                  : 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]'
              }`}
              priority
            />
          </div>
          <span
            className={`font-display text-[1.45rem] sm:text-[1.7rem] font-medium tracking-tight leading-none transition-colors duration-300 ${
              isSolid ? 'text-brand-ink' : 'text-white'
            }`}
          >
            Saturn Estate
          </span>
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-0.5" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = linkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-1.5 text-[13px] tracking-[0.01em] rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isSolid
                    ? `focus-visible:ring-brand-navy focus-visible:ring-offset-white ${
                        active
                          ? 'text-brand-navy font-semibold bg-black/[0.04]'
                          : 'text-[#2a3339] font-medium hover:text-brand-navy hover:bg-black/[0.04]'
                      }`
                    : `focus-visible:ring-white focus-visible:ring-offset-[#081018] ${
                        active
                          ? 'text-white font-semibold bg-white/15'
                          : 'text-white/90 font-medium hover:text-white hover:bg-white/10'
                      }`
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center space-x-2.5 sm:space-x-3">
          <Link
            href="/list-your-place"
            className={`hidden sm:inline-flex items-center justify-center text-[13px] font-semibold px-5 py-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isSolid
                ? 'bg-brand-navy text-white hover:bg-brand-blue focus-visible:ring-brand-navy focus-visible:ring-offset-white'
                : 'bg-white text-brand-ink hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-[#081018]'
            }`}
          >
            List a Residence
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={`lg:hidden relative flex justify-center items-center w-10 h-10 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isSolid
                ? 'bg-black/[0.05] text-black focus-visible:ring-brand-navy focus-visible:ring-offset-white'
                : 'bg-white/15 text-white focus-visible:ring-white focus-visible:ring-offset-[#081018]'
            }`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`absolute h-[1.5px] w-[18px] bg-current transition-transform duration-300 ${
                mobileMenuOpen ? 'rotate-45' : '-translate-y-[5px]'
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-[18px] bg-current transition-opacity duration-300 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-[18px] bg-current transition-transform duration-300 ${
                mobileMenuOpen ? '-rotate-45' : 'translate-y-[5px]'
              }`}
            />
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          className={`lg:hidden mx-[3%] mt-3 px-6 py-6 rounded-3xl flex flex-col animate-slide-in-0-4s shadow-2xl pointer-events-auto ${
            isSolid
              ? 'bg-white/95 backdrop-blur-2xl border border-white/80 text-brand-ink'
              : 'bg-[#14191d]/90 backdrop-blur-2xl border border-white/10 text-white'
          }`}
        >
          {NAV_LINKS.map((item) => {
            const active = linkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[15px] font-medium py-3 border-b last:border-0 rounded-md focus-visible:outline-none focus-visible:ring-2 ${
                  isSolid
                    ? 'text-brand-ink border-black/[0.06] hover:text-brand-blue focus-visible:ring-brand-navy'
                    : 'text-white border-white/10 hover:text-white focus-visible:ring-white'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <Link
            href="/list-your-place"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center bg-brand-navy text-white font-semibold text-sm py-3 rounded-full mt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            List a Residence
          </Link>
        </div>
      ) : null}
    </header>
  );
}
