import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function StyleGuidePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-4xl mx-auto px-[5%] space-y-12">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight">
            Style Guide
          </h1>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#1d1d1f]">Color Palette</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-brand-blue text-white font-mono text-xs">
                <div className="font-bold mb-1">Brand Blue</div>
                #4b7697
              </div>
              <div className="p-4 rounded-xl bg-brand-blue-light text-white font-mono text-xs">
                <div className="font-bold mb-1">Blue Light</div>
                #7fa5c0
              </div>
              <div className="p-4 rounded-xl bg-brand-blue-tag text-black font-mono text-xs">
                <div className="font-bold mb-1">Blue Tag</div>
                #c1cfd9
              </div>
              <div className="p-4 rounded-xl bg-brand-bg-gray text-black font-mono text-xs border border-brand-stroke">
                <div className="font-bold mb-1">Bg Gray</div>
                #e8e8e8
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#1d1d1f]">Typography</h2>
            <div className="space-y-2 text-[#1d1d1f]">
              <div className="text-4xl font-bold">Heading 1 - Lato Bold</div>
              <div className="text-3xl font-bold">Heading 2 - Lato Bold</div>
              <div className="text-2xl font-bold">Heading 3 - Lato Bold</div>
              <div className="text-xl font-bold">Heading 4 - Lato Bold</div>
              <p className="text-base text-brand-text-dark">Body Text - Lato Regular</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
