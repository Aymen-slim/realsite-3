import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-4xl mx-auto px-[5%]">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-8">
            Terms of Service
          </h1>

          <div className="space-y-6 text-brand-text-dark text-base sm:text-lg leading-relaxed">
            <p>
              Welcome to Saturn Estate. By accessing or using our website, listings, and advisory services, you agree to comply with and be bound by the following terms and conditions.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Use of Website and Listings</h2>
            <p>
              All property listings, architectural renderings, pricing data, and market reports presented on this website are for informational purposes and subject to prior sale, change, or withdrawal without notice.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Intellectual Property</h2>
            <p>
              All content, photography, branding, and layouts are the exclusive intellectual property of Saturn Estate and protected under applicable copyright laws.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Limitation of Liability</h2>
            <p>
              Saturn Estate shall not be held liable for any direct or consequential damages arising from the use or inability to use materials on this platform.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
