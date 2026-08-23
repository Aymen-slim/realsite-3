import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex flex-col justify-between">
      <Navbar />

      <section className="flex-1 flex items-center justify-center pt-40 pb-28 px-[5%] text-center">
        <div className="max-w-md mx-auto">
          <div className="text-8xl font-black text-brand-blue mb-4 tracking-tighter">
            404
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] mb-4">
            Page Not Found
          </h1>
          <p className="text-brand-text-dark text-base mb-8 leading-relaxed">
            The page you are looking for doesn&apos;t exist or has been moved to another location.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-md hover:scale-105"
          >
            Back to Home
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
