import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-4xl mx-auto px-[5%]">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-8">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-brand-text-dark text-base sm:text-lg leading-relaxed">
            <p>
              At Saturn Estate, we are committed to protecting your personal information and privacy. This Privacy Policy describes how we collect, use, and share information when you interact with our website and services.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Information We Collect</h2>
            <p>
              We collect information that you provide directly to us when inquiring about properties, subscribing to our newsletter, or submitting property listings.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">How We Use Your Information</h2>
            <p>
              Your information is used strictly to provide real estate advisory services, coordinate property viewings, and communicate updates regarding your transactions.
            </p>
            <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Data Security</h2>
            <p>
              We implement industry-standard encryption and security protocols to safeguard your personal data against unauthorized access or disclosure.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
