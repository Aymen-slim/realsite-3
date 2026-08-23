import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function LicensePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-4xl mx-auto px-[5%] space-y-6 text-brand-text-dark">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-8">
            Licensing &amp; Assets
          </h1>

          <p className="text-base sm:text-lg leading-relaxed">
            All photography, typography, and iconography utilized throughout this platform are licensed for commercial and personal usage.
          </p>

          <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Photography</h2>
          <p>
            Curated imagery sourced from Unsplash and proprietary architectural commissions under authorized commercial licensing.
          </p>

          <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Typography</h2>
          <p>
            Google Fonts - Lato font family released under the Open Font License (OFL).
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
