import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function InstructionPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-3xl mx-auto px-[5%] space-y-6 text-brand-text-dark">
          <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            Studio
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-brand-ink tracking-tight mb-8">
            Instructions
          </h1>

          <p className="text-base sm:text-lg leading-relaxed font-light">
            Notes for keeping Saturn Estate current: residences, journal pieces, and how the studio is reached.
          </p>

          <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Residences</h2>
          <p className="font-light">
            Listings live as data in the Next.js pages. Each needs photography, an address, a price, and a short architectural description — not a brochure paragraph.
          </p>

          <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Journal</h2>
          <p className="font-light">
            Articles are authored in the post map: a title, a category, a reading time, and a few considered paragraphs.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
