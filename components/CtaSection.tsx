import Link from 'next/link';

export default function CtaSection() {
  return (
    <section className="bg-brand-blue py-16 md:py-24 text-white overflow-hidden">
      <div className="max-w-[48rem] mx-auto px-[5%] text-center">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-tight mb-5 animate-slide-in-0-6s">
          Your Dream Home Awaits – Get Started Now
        </h2>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-white/95 leading-relaxed mb-8 max-w-2xl mx-auto font-normal animate-slide-in-0-8s">
          Are you ready to embark on your real estate journey? Whether you&apos;re buying, selling, investing, or simply exploring the market, we&apos;re here to make it happen for you. Discover how Real Estatoe can turn your real estate dreams into reality.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-in-1s">
          <Link
            href="/listing"
            className="inline-flex items-center justify-center bg-white text-black border border-white hover:bg-transparent hover:text-white text-base font-medium px-7 py-3 rounded-full transition-all duration-200"
          >
            Browse Property
          </Link>
          <Link
            href="/list-your-place"
            className="inline-flex items-center justify-center bg-transparent text-white border border-white hover:bg-white hover:text-black text-base font-medium px-7 py-3 rounded-full transition-all duration-200"
          >
            Add Listing
          </Link>
        </div>
      </div>
    </section>
  );
}
