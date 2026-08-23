import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative pt-8 md:pt-16 pb-12 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          {/* Main Headline */}
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold leading-tight tracking-tight mb-5 animate-slide-in-0-6s">
            Your Home Search, Simplified – Explore with Us!
          </h1>

          {/* Subtitle / Description */}
          <p className="text-white text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-normal opacity-95 animate-slide-in-0-8s">
            Welcome to Saturn Estate, where your journey to finding the perfect home begins. Whether you&apos;re searching for a cozy apartment, a spacious family house, or an investment property, we have the expertise and resources to make your vision a reality.
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-in-1s">
            <Link
              href="/listing"
              className="inline-flex items-center justify-center bg-white text-black border border-white hover:bg-transparent hover:text-white text-base font-medium px-7 py-3 rounded-full transition-all duration-200"
            >
              Browse Listing
            </Link>
            <Link
              href="/list-your-place"
              className="inline-flex items-center justify-center bg-transparent text-white border border-white hover:bg-white hover:text-black text-base font-medium px-7 py-3 rounded-full transition-all duration-200"
            >
              List Your Place
            </Link>
          </div>
        </div>

        {/* Hero Showcase Image */}
        <div className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/65224c03e11cc8a45f5c09fd_hero-min.png"
            alt="Real estate modern building architecture"
            width={1440}
            height={720}
            priority
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
