import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-3xl mx-auto px-[5%]">
          <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            Legal
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-brand-ink tracking-tight mb-8 leading-[1.08]">
            Terms of Service
          </h1>

          <div className="space-y-6 text-brand-text-dark text-base sm:text-lg leading-relaxed font-light">
            <p>
              By using this site and the advisory services of Saturn Estate, you agree to the terms below.
            </p>
            <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Listings</h2>
            <p>
              Residences, drawings, and prices are offered subject to prior sale, change, or withdrawal. Nothing here is an offer until it is written and signed.
            </p>
            <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Work product</h2>
            <p>
              Photography, words, and the arrangement of this site belong to Saturn Estate unless stated otherwise.
            </p>
            <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Liability</h2>
            <p>
              Saturn Estate is not liable for losses arising from use of this site beyond what the law requires.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
