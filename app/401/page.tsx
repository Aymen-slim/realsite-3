'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PasswordProtectedPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === 'admin' || password.trim() === 'pass') {
      alert('Access granted.');
    } else {
      setError(true);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-40 pb-28 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-6 text-center">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.28em] uppercase text-brand-blue">Restricted</p>
          <h1 className="font-display text-3xl font-medium text-brand-ink mb-3">This page is locked.</h1>
          <p className="text-brand-text-dark text-sm mb-8 font-light">
            Enter the password to continue.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-2xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue/30 text-center text-sm"
              required
            />
            {error ? <p className="text-xs text-red-500">That password is not recognized.</p> : null}
            <button
              type="submit"
              className="w-full bg-brand-navy text-white font-semibold py-3 rounded-full hover:bg-brand-blue transition-colors"
            >
              Continue
            </button>
          </form>

          <div className="mt-8">
            <Link href="/" className="text-xs text-brand-navy hover:underline">
              ← Return home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
