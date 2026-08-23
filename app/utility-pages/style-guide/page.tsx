import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function StyleGuidePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-4xl mx-auto px-[5%] space-y-12">
          <div>
            <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
              System
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-brand-ink tracking-tight">
              Style guide
            </h1>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-medium text-brand-ink">Color</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-brand-navy text-white font-mono text-xs">
                <div className="font-semibold mb-1">Navy</div>
                #163044
              </div>
              <div className="p-4 rounded-2xl bg-brand-blue text-white font-mono text-xs">
                <div className="font-semibold mb-1">Blue</div>
                #3a657f
              </div>
              <div className="p-4 rounded-2xl bg-brand-blue-tag text-brand-ink font-mono text-xs">
                <div className="font-semibold mb-1">Mist</div>
                #c5d4de
              </div>
              <div className="p-4 rounded-2xl bg-brand-bg-gray text-brand-ink font-mono text-xs border border-brand-stroke">
                <div className="font-semibold mb-1">Paper</div>
                #eef1f3
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-medium text-brand-ink">Type</h2>
            <div className="space-y-3 text-brand-ink">
              <div className="font-display text-5xl font-medium">Display — Cormorant Garamond</div>
              <div className="text-lg font-medium">Sans — Plus Jakarta Sans</div>
              <p className="text-base text-brand-text-dark font-light">
                Body is set light, with generous leading. Headlines stay in the display serif.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
