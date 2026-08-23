'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ListYourPlacePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="bg-brand-blue pt-36 pb-20 md:pt-44 md:pb-24 text-white text-center">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            List Your Property
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal">
            Reach thousands of verified buyers and high-net-worth investors across our premier global network.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-[5%]">
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-2xl text-center">
              <h2 className="text-2xl font-bold mb-2">Listing Submitted!</h2>
              <p>Thank you for submitting your property. Our listing specialist will review the details and reach out.</p>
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
                  Property Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern Waterfront Villa in Miami"
                  className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                    Property Type
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue">
                    <option>Villa</option>
                    <option>Penthouse</option>
                    <option>Apartment</option>
                    <option>Retreat / Estate</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                    Listing Type
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue">
                    <option>For Sale</option>
                    <option>For Rent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                    Price ($)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="$2,500,000"
                    className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="4"
                    className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                    Bathrooms
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="3.5"
                    className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                  Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="Street address, City, State, ZIP"
                  className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1d1d1f] mb-2">
                  Description
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe the architectural highlights, views, and unique amenities..."
                  className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold py-3.5 rounded-full transition-all shadow-md hover:scale-[1.02]"
              >
                Submit Listing
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
