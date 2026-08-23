import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative pt-8 md:pt-16 pb-12 overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <p className="mb-4 text-[11px] sm:text-xs font-semibold tracking-[0.32em] uppercase text-white/70 animate-slide-in-0-4s">
            Private Collection
          </p>
          <h1 className="font-display text-white text-3xl sm:text-5xl md:text-[3.6rem] font-medium leading-[1.08] tracking-tight mb-5 animate-slide-in-0-6s">
            Residences shaped by water, light, and time.
          </h1>
          <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-light animate-slide-in-0-8s">
            Waterfront villas, sky residences, and private estates — each chosen for architecture, setting, and the way it is lived in.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 animate-slide-in-1s">
            <Link
              href="/listing"
              className="inline-flex items-center justify-center bg-white text-brand-ink hover:bg-white/90 text-sm font-semibold px-7 py-3 rounded-full transition-colors"
            >
              View Residences
            </Link>
            <Link
              href="/list-your-place"
              className="inline-flex items-center justify-center bg-transparent text-white border border-white/40 hover:bg-white hover:text-brand-ink text-sm font-semibold px-7 py-3 rounded-full transition-all"
            >
              List a Property
            </Link>
          </div>
        </div>

        <div className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-3xl">
          <Image
            src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/65224c03e11cc8a45f5c09fd_hero-min.png"
            alt="Waterfront architecture"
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
