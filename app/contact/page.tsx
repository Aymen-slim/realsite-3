'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="bg-brand-blue pt-36 pb-20 md:pt-44 md:pb-24 text-white text-center">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Contact Us
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal">
            Have questions or looking to schedule a private viewing? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-[5%]">
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-2xl text-center">
              <h2 className="text-2xl font-bold mb-2">Thank you!</h2>
              <p>Your message has been received. One of our agents will contact you shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-brand-stroke/60 shadow-xl"
            >
              <div>
                <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold py-3.5 rounded-full transition-all shadow-md hover:scale-[1.02]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
