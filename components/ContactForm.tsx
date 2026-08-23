'use client';

import { useEffect, useState } from 'react';

const details = [
  {
    label: 'Email',
    value: 'inquiries@saturnestate.com',
    href: 'mailto:inquiries@saturnestate.com',
  },
  {
    label: 'Telephone',
    value: '+1 (212) 555-0148',
    href: 'tel:+12125550148',
  },
  {
    label: 'Studio',
    value: 'By appointment, New York',
  },
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#f4f6f7] pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(22,48,68,0.07),transparent_42%)]" />
      <div className="relative max-w-[80rem] mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div
          className={`lg:col-span-5 transition-all duration-700 ease-out ${
            ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="mb-4 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-[3.7rem] font-medium text-brand-ink tracking-tight leading-[1.05] mb-5">
            A viewing, a listing, or a quiet question.
          </h1>
          <p className="text-brand-text-dark text-base md:text-lg font-light leading-relaxed mb-10 max-w-md">
            We reply within a business day.
          </p>

          <ul className="space-y-6">
            {details.map((item, i) => (
              <li
                key={item.label}
                style={{ transitionDelay: `${180 + i * 90}ms` }}
                className={`transition-all duration-700 ease-out ${
                  ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="text-[11px] tracking-[0.2em] uppercase text-brand-text-dark mb-1.5">
                  {item.label}
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-lg text-brand-ink hover:text-brand-blue transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="text-lg text-brand-ink">{item.value}</div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`lg:col-span-7 transition-all duration-700 delay-150 ease-out ${
            ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {submitted ? (
            <div className="bg-white rounded-[1.75rem] p-10 sm:p-14 shadow-[0_20px_60px_rgba(20,25,29,0.07)]">
              <p className="mb-3 text-[11px] font-semibold tracking-[0.24em] uppercase text-brand-blue">
                Sent
              </p>
              <h2 className="font-display text-4xl font-medium text-brand-ink mb-3">Received.</h2>
              <p className="text-brand-text-dark font-light">An advisor will write back shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="bg-white rounded-[1.75rem] p-7 sm:p-10 shadow-[0_20px_60px_rgba(20,25,29,0.07)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-xs font-semibold tracking-wide uppercase text-brand-text-dark mb-2">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-[#f7f8f9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/25 focus:border-brand-blue/40 transition-all"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-semibold tracking-wide uppercase text-brand-text-dark mb-2">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-[#f7f8f9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/25 focus:border-brand-blue/40 transition-all"
                  />
                </label>
              </div>
              <label className="block">
                <span className="block text-xs font-semibold tracking-wide uppercase text-brand-text-dark mb-2">
                  Phone
                </span>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-[#f7f8f9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/25 focus:border-brand-blue/40 transition-all"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold tracking-wide uppercase text-brand-text-dark mb-2">
                  Interest
                </span>
                <select className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-[#f7f8f9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/25 focus:border-brand-blue/40 transition-all">
                  <option>Private viewing</option>
                  <option>Buying</option>
                  <option>Selling</option>
                  <option>Something else</option>
                </select>
              </label>
              <label className="block">
                <span className="block text-xs font-semibold tracking-wide uppercase text-brand-text-dark mb-2">
                  Note
                </span>
                <textarea
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-brand-stroke bg-[#f7f8f9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/25 focus:border-brand-blue/40 transition-all resize-none"
                />
              </label>
              <button
                type="submit"
                className="w-full sm:w-auto bg-brand-navy hover:bg-brand-blue text-white font-semibold px-10 py-3.5 rounded-full transition-transform duration-300 hover:-translate-y-0.5"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
