import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex flex-col justify-between">
      <Navbar />

      <section className="flex-1 flex items-center justify-center pt-40 pb-28 px-[5%] text-center">
        <div className="max-w-md mx-auto">
          <div className="font-display text-8xl font-medium text-brand-navy mb-4 tracking-tight">404</div>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-brand-ink mb-4">
            This page has moved.
          </h1>
          <p className="text-brand-text-dark text-base mb-8 leading-relaxed font-light">
            The address you asked for is not here. Return home, or write to the studio if you were expecting something particular.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-brand-navy hover:bg-brand-blue text-white font-semibold px-8 py-3.5 rounded-full transition-colors"
          >
            Back to home
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
