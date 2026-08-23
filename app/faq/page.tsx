import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CtaSection from '@/components/CtaSection';

const faqs = [
  {
    q: 'How do I start the process of buying a home with Saturn Estate?',
    a: 'To begin the home-buying process, simply reach out to us via phone, email, or our website contact form. One of our experienced agents will schedule a consultation to discuss your needs and goals.',
  },
  {
    q: 'Do I need to pay a fee for your services when buying a property?',
    a: 'No, as a buyer, you typically do not pay a fee for our services. Our commission is typically paid by the seller, so you can benefit from our expertise at no extra cost to you.',
  },
  {
    q: 'What should I consider when choosing a neighborhood to live in?',
    a: 'We recommend considering factors such as your budget, proximity to work, schools, public transportation, safety, amenities, and your lifestyle preferences. Our agents can help you find the right neighborhood to suit your needs.',
  },
  {
    q: 'How do I get pre-approved for a mortgage?',
    a: 'We can connect you with reputable mortgage lenders who will assess your financial situation and provide a pre-approval letter, which strengthens your position as a serious buyer in the real estate market.',
  },
  {
    q: 'What is the role of a real estate agent in the home-buying process?',
    a: 'Real estate agents play a crucial role in helping you find and purchase a property. They provide market expertise, negotiate on your behalf, guide you through the paperwork, and ensure a smooth transaction from start to finish.',
  },
  {
    q: 'How long does it typically take to find and purchase a property?',
    a: 'The timeline can vary depending on market conditions, your specific requirements, and how quickly you find the right property. On average, the process can take a few weeks to several months.',
  },
  {
    q: 'What costs should I budget for when buying a home?',
    a: 'In addition to the down payment, you should budget for closing costs, which include fees for inspections, appraisals, and title insurance. Your agent will provide a detailed breakdown of expected expenses.',
  },
  {
    q: 'How can I make a competitive offer on a property in a competitive market?',
    a: "Your agent will help you determine a competitive offer by considering recent sales, market conditions, and the property's condition. Offering a strong earnest money deposit and flexible closing dates can also make your offer more appealing.",
  },
  {
    q: 'What happens during the home inspection process?',
    a: "A home inspection is a crucial step. An inspector examines the property for any issues or concerns, and you'll receive a report with findings. Depending on the results, you may negotiate repairs with the seller.",
  },
  {
    q: 'What should I expect on closing day?',
    a: "On closing day, you'll sign the final paperwork, transfer funds, and receive the keys to your new property. Your agent will ensure that all necessary documents are in order, making the process as smooth as possible.",
  },
];

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="bg-brand-blue pt-36 pb-20 md:pt-44 md:pb-24 text-white text-center">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal">
            Welcome to our FAQ section, where we aim to provide answers to some of the most common questions our clients and visitors have.
          </p>
        </div>
      </section>

      {/* FAQs List */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-[5%] space-y-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl border border-brand-stroke/70 bg-white hover:border-brand-blue/40 hover:shadow-lg transition-all duration-300"
            >
              <h2 className="text-lg sm:text-xl font-bold text-[#1d1d1f] mb-3">
                {faq.q}
              </h2>
              <p className="text-brand-text-dark text-sm sm:text-base leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}

          {/* Still Have Questions Box */}
          <div className="mt-16 p-8 sm:p-12 text-center rounded-2xl bg-brand-bg-gray/40 border border-brand-stroke/50">
            <h3 className="text-2xl font-bold text-[#1d1d1f] mb-2">Still have questions?</h3>
            <p className="text-brand-text-dark text-sm sm:text-base mb-6">
              Can&apos;t find the answer you&apos;re looking for? Reach out to our dedicated support team.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-brand-blue text-white hover:bg-brand-blue/90 font-semibold px-8 py-3 rounded-full transition-all shadow-md hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </main>
  );
}
