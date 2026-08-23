'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';

export default function ListYourPlacePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero
        eyebrow="Sellers"
        title="Place a residence with us."
        subtitle="A considered audience of buyers and private investors. Representation that treats the house as architecture, not inventory."
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-xl mx-auto px-[5%]">
          {submitted ? (
            <div className="bg-[#eef6f1] border border-[#cfe3d6] text-[#24543a] p-10 rounded-3xl text-center">
              <h2 className="font-display text-3xl font-medium mb-2 text-brand-ink">Submitted.</h2>
              <p className="font-light">A listing advisor will review the details and write back.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-5 bg-[#f7f8f9] p-8 sm:p-10 rounded-3xl"
            >
              <div>
                <label className="block text-sm font-semibold text-brand-ink mb-2">Residence title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Waterfront villa, Miami"
                  className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-brand-ink mb-2">Type</label>
                  <select className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30">
                    <option>Villa</option>
                    <option>Penthouse</option>
                    <option>Apartment</option>
                    <option>Estate</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-ink mb-2">Offering</label>
                  <select className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30">
                    <option>For Sale</option>
                    <option>For Rent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-brand-ink mb-2">Price</label>
                  <input
                    type="text"
                    required
                    placeholder="$2,500,000"
                    className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-ink mb-2">Bedrooms</label>
                  <input
                    type="number"
                    required
                    placeholder="4"
                    className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-ink mb-2">Bathrooms</label>
                  <input
                    type="number"
                    required
                    placeholder="3.5"
                    className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-ink mb-2">Address</label>
                <input
                  type="text"
                  required
                  placeholder="Street, city, state"
                  className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-ink mb-2">Notes</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Architecture, views, what makes the house itself…"
                  className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-navy hover:bg-brand-blue text-white font-semibold py-3.5 rounded-full transition-colors"
              >
                Submit residence
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
