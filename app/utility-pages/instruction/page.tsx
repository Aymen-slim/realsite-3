import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function InstructionPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-4xl mx-auto px-[5%] space-y-6 text-brand-text-dark">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-8">
            Instructions
          </h1>

          <p className="text-base sm:text-lg leading-relaxed">
            Welcome to the documentation guide for managing Saturn Estate. Below you will find step-by-step instructions on updating property listings, publishing market insights, and configuring communication channels.
          </p>

          <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Managing Property Listings</h2>
          <p>
            Listings can be added or customized directly through the CMS or dynamic Next.js data models. Each property includes high-resolution photography, geo-coordinates, price schedules, and architectural specifications.
          </p>

          <h2 className="text-2xl font-bold text-[#1d1d1f] pt-4">Publishing Blog Posts</h2>
          <p>
            Insights and market analyses can be authored with rich markdown formatting, category tags, and reading estimates.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
