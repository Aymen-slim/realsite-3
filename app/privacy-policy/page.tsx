import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-3xl mx-auto px-[5%]">
          <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
            Legal
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-brand-ink tracking-tight mb-8 leading-[1.08]">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-brand-text-dark text-base sm:text-lg leading-relaxed font-light">
            <p>
              Saturn Estate collects only what is required to represent you: inquiries, listing submissions, and newsletter addresses you choose to give us.
            </p>
            <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">What we collect</h2>
            <p>
              Information you send when asking about a residence, listing a property, or joining the letter. We do not buy lists.
            </p>
            <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">How it is used</h2>
            <p>
              To reply, to arrange viewings, and to send the occasional note you asked for. Nothing else.
            </p>
            <h2 className="font-display text-2xl font-medium text-brand-ink pt-4">Security</h2>
            <p>
              We keep ordinary, current safeguards in place and do not share personal data for advertising.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
