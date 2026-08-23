import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LicensePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-3xl mx-auto px-[5%] space-y-6 text-brand-text-dark">
          <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            Legal
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-brand-ink tracking-tight mb-8">
            Licensing
          </h1>

          <p className="text-base sm:text-lg leading-relaxed font-light">
            Photography, type, and marks used on this site are licensed for the studio’s commercial use.
          </p>

          <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Photography</h2>
          <p className="font-light">
            Imagery from licensed commissions and stock under commercial terms.
          </p>

          <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Typography</h2>
          <p className="font-light">
            Cormorant Garamond and Plus Jakarta Sans, served by Google Fonts under the SIL Open Font License.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
