'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const faqs = [
  {
    q: 'How do we begin?',
    a: 'Write to us. An advisor will ask how you live — light, water, privacy — then open only the residences that fit.',
  },
  {
    q: 'Do buyers pay a fee?',
    a: 'Usually no. Buyer representation is paid from the seller’s commission. If a matter needs a different structure, we say so before any work starts.',
  },
  {
    q: 'How do you choose a neighborhood?',
    a: 'Budget, the commute, schools if they matter, and the street itself. We would rather walk a block with you than send a map.',
  },
  {
    q: 'Can you help with financing?',
    a: 'Yes. We introduce private bankers we trust. A pre-approval letter changes how an offer is received.',
  },
  {
    q: 'How long does a purchase take?',
    a: 'A few weeks when the house is obvious; several months when it is not. We will not hurry a decision that has to last.',
  },
  {
    q: 'What should I budget beyond the price?',
    a: 'Closing costs, inspections, and a reserve. You will have a clear schedule of numbers before you write an offer.',
  },
  {
    q: 'What happens at inspection and closing?',
    a: 'An independent inspector walks the house and you receive a written report. On closing day: signatures, funds, and the keys. We stay until the last page is correct.',
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);
  const [visible, setVisible] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[52rem] mx-auto px-[5%]">
        <div ref={listRef} className="divide-y divide-brand-stroke/80 border-y border-brand-stroke/80">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                style={{ transitionDelay: `${i * 70}ms` }}
                className={`transition-all duration-700 ease-out ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                >
                  <span className="font-display text-[1.35rem] sm:text-[1.6rem] font-medium text-brand-ink leading-snug group-hover:text-brand-navy transition-colors">
                    {faq.q}
                  </span>
                  <span
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-stroke text-brand-navy transition-all duration-500 ${
                      isOpen ? 'rotate-45 bg-brand-navy text-white border-brand-navy' : 'group-hover:border-brand-navy'
                    }`}
                    aria-hidden
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-14 text-brand-text-dark text-sm sm:text-base leading-relaxed font-light">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="font-display text-2xl text-brand-ink">Another question?</p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-brand-navy hover:bg-brand-blue text-white text-sm font-semibold px-7 py-3 rounded-full transition-colors"
          >
            Write to us
          </Link>
        </div>
      </div>
    </section>
  );
}
