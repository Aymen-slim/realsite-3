import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CtaSection from '@/components/CtaSection';
import AboutVideoHero from '@/components/AboutVideoHero';

const teamMembers = [
  {
    name: 'John Smith',
    role: 'Founder & Lead Advisor',
    bio: 'Fifteen years in the market, and a preference for homes that still feel inevitable a decade later. John leads acquisitions for both buyers and sellers.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3a4ef7a6f93206b6a_Team_Avatar_5.jpg',
  },
  {
    name: 'Emily Davis',
    role: 'Senior Sales Advisor',
    bio: 'Emily’s reading of a room — and of a negotiation — is unusually precise. She is the person clients call when the house has to be the one.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae37c23f39276c3ccbd_Team_Avatar_6.jpg',
  },
  {
    name: 'Sarah Johnson',
    role: 'Property Specialist',
    bio: 'Sarah matches people to places with unusual patience. Detail is not a style for her; it is the work.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3d4a92133be87a9fa_Team_Avatar_4.jpg',
  },
  {
    name: 'Michael Brown',
    role: 'Investment Advisor',
    bio: 'Michael looks at residences the way a patient investor should: yield, scarcity, and whether the architecture will still hold value.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae36a63b8b3ab676b71_Team_Avatar_2.jpg',
  },
  {
    name: 'Jane Elwin',
    role: 'Communications',
    bio: 'Jane makes a listing readable. The photography, the words, the first impression — arranged so a property is understood, not advertised.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae394ac97f31bf16bed_Team_Avatar_3.jpg',
  },
  {
    name: 'Zara Klein',
    role: 'Property Specialist',
    bio: 'Zara’s work is matching. She remembers how a client lives, and she will not send a house that does not fit.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae301945334e6174f7d_Team_Avatar_1.jpg',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutVideoHero />

      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-[80rem] mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
              Practice
            </p>
            <h2 className="font-display text-[2.4rem] sm:text-5xl font-medium text-brand-ink mb-6 tracking-tight leading-[1.08]">
              Excellence, without the spectacle.
            </h2>
            <p className="text-brand-text-dark text-base md:text-lg leading-relaxed mb-4 font-light">
              Saturn Estate exists so a real estate transaction can be calm, exact, and tailored — not a performance. We take the long view of an address.
            </p>
            <p className="text-brand-text-dark text-base md:text-lg leading-relaxed font-light">
              The work is simple to state and difficult to do: choose well, represent honestly, and leave the architecture to speak.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(20,25,29,0.12)]">
            <Image
              src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cbc8918ca54677bbb_Image_3.jpg"
              alt="Saturn Estate advisors"
              width={1232}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[#f4f6f7]">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
              Method
            </p>
            <h2 className="font-display text-[2.35rem] sm:text-5xl font-medium text-brand-ink tracking-tight leading-[1.08]">
              How we help
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/65234f803246e2e5ccf42710_Goals.png',
                title: 'Understand the life',
                copy: 'A first conversation about light, privacy, water, and the rooms that actually matter — not a checklist.',
              },
              {
                icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce6255a39c3d816eca_Propert.png',
                title: 'Open the right house',
                copy: 'We search the private collection first. You will only see residences that already fit.',
              },
              {
                icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/65234f80b97a83b9c27be182_Deal.png',
                title: 'Close with care',
                copy: 'When the house is the one, we negotiate and complete so the only remaining ceremony is the key.',
              },
            ].map((card) => (
              <div key={card.title} className="bg-white p-8 rounded-3xl border border-white shadow-sm">
                <Image src={card.icon} alt="" width={48} height={48} className="w-12 h-12 mb-6" />
                <h3 className="font-display text-[1.65rem] font-medium text-brand-ink mb-3 leading-tight">
                  {card.title}
                </h3>
                <p className="text-brand-text-dark text-sm leading-relaxed font-light">{card.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="mb-14">
            <p className="mb-3 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-brand-blue">
              Studio
            </p>
            <h2 className="font-display text-[2.35rem] sm:text-5xl font-medium text-brand-ink mb-3 tracking-tight leading-[1.08]">
              Advisors
            </h2>
            <p className="text-brand-text-dark text-base font-light">The people who will actually pick up the phone.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-3xl p-4 bg-[#f7f8f9] hover:bg-white hover:shadow-[0_18px_40px_rgba(20,25,29,0.08)] transition-all duration-300"
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5">
                  <Image src={member.avatar} alt={member.name} fill className="object-cover" />
                </div>
                <div className="px-2 pb-3">
                  <h3 className="font-display text-xl font-medium text-brand-ink">{member.name}</h3>
                  <div className="text-brand-blue text-sm font-medium mb-3">{member.role}</div>
                  <p className="text-brand-text-dark text-sm leading-relaxed font-light">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </main>
  );
}
