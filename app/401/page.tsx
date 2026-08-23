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
      alert('Access granted!');
    } else {
      setError(true);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-40 pb-28 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center mx-auto mb-6">
            🔒
          </div>
          <h1 className="text-3xl font-bold text-[#1d1d1f] mb-3">Protected Page</h1>
          <p className="text-brand-text-dark text-sm mb-8">
            This page is password protected. Please enter the password to view the content.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue text-center text-sm"
              required
            />
            {error && <p className="text-xs text-red-500">Incorrect password. Please try again.</p>}
            <button
              type="submit"
              className="w-full bg-brand-blue text-white font-semibold py-3 rounded-full hover:bg-brand-blue/90 transition-all shadow-md"
            >
              Submit
            </button>
          </form>

          <div className="mt-8">
            <Link href="/" className="text-xs text-brand-blue hover:underline">
              ← Return Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
