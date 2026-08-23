type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-navy pt-32 pb-16 md:pt-40 md:pb-20 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,255,255,0.14),transparent_48%)]" />
      <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-white/[0.05] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white" />
      <div className="relative max-w-[80rem] mx-auto px-[5%]">
        {eyebrow ? (
          <p className="mb-4 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-white/55 animate-slide-in-0-4s">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-4xl sm:text-5xl md:text-[4.15rem] font-medium tracking-tight mb-4 text-balance leading-[1.05] max-w-3xl animate-slide-in-0-6s">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-base sm:text-lg text-white/68 max-w-xl font-light leading-relaxed animate-slide-in-0-8s">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
