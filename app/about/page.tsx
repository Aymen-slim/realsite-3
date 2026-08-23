import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CtaSection from '@/components/CtaSection';

const teamMembers = [
  {
    name: 'John Smith',
    role: 'Founder and Lead Agent',
    bio: 'John has been in the real estate industry for over 15 years and has a deep understanding of the local market. His commitment to his clients and his passion make him the go-to agent for both buyers and sellers.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3a4ef7a6f93206b6a_Team_Avatar_5.jpg',
  },
  {
    name: 'Emily Davis',
    role: 'Senior Sales Agent',
    bio: 'Emily\'s extensive knowledge of the market and her strong negotiation skills make her a valuable asset to our team. She takes pride in helping clients find their dream homes.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae37c23f39276c3ccbd_Team_Avatar_6.jpg',
  },
  {
    name: 'Sarah Johnson',
    role: 'Property Specialist',
    bio: 'Sarah\'s attention to detail and her ability to match clients with the perfect property are unmatched. She\'s known for her personalized approach and commitment.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae3d4a92133be87a9fa_Team_Avatar_4.jpg',
  },
  {
    name: 'Michael Brown',
    role: 'Investment Expert',
    bio: 'Michael specializes in real estate investments and has a keen eye for identifying opportunities. Whether you\'re a first-time investor or looking to expand your portfolio.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae36a63b8b3ab676b71_Team_Avatar_2.jpg',
  },
  {
    name: 'Jane',
    role: 'Communication Specialist',
    bio: 'Jane ensures that our listings shine in the market. Her marketing strategies, coupled with her strong communication skills, help our clients\' properties stand out.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae394ac97f31bf16bed_Team_Avatar_3.jpg',
  },
  {
    name: 'Zara',
    role: 'Property Specialist',
    bio: 'Zara\'s attention to detail and her ability to match clients with the perfect property are unmatched. She\'s known for her personalized approach and client care.',
    avatar: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aae301945334e6174f7d_Team_Avatar_1.jpg',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-brand-blue pt-36 pb-20 md:pt-44 md:pb-28 text-white text-center">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 max-w-4xl mx-auto">
            Welcome to Saturn Estate - Your Trusted Real Estate Partner
          </h1>
          <p className="text-base sm:text-xl text-white/90 max-w-2xl mx-auto mb-8 font-normal">
            With a commitment to excellence and a passion for real estate, we are here to guide you every step of the way.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <Link
              href="/listing"
              className="bg-white text-black hover:bg-white/90 text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
            >
              Browse Listing
            </Link>
            <Link
              href="/list-your-place"
              className="bg-white/20 backdrop-blur-md text-white border border-white/40 hover:bg-white hover:text-black text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-xl hover:scale-105"
            >
              Add Property
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
            <Image
              src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522b0b43cc18faf8eb1ed70_SaturnEstate_1.jpg"
              alt="Saturn Estate Building"
              width={1600}
              height={900}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[80rem] mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] mb-6 tracking-tight">
              Redefining Real Estate Excellence
            </h2>
            <p className="text-brand-text-dark text-base md:text-lg leading-relaxed mb-4">
              At Saturn Estate, our vision is simple yet powerful: we aspire to redefine real estate excellence. We envision a future where every real estate transaction is seamless, stress-free, and tailored to our clients&apos; unique needs.
            </p>
            <p className="text-brand-text-dark text-base md:text-lg leading-relaxed">
              Our goal is to set new standards in the industry by continuously innovating, embracing technology, and delivering unparalleled value.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cbc8918ca54677bbb_Image_3.jpg"
              alt="Team"
              width={1232}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section className="py-20 md:py-28 bg-brand-bg-gray/30 border-y border-brand-stroke/40">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] mb-3 tracking-tight">
              How we Help
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-brand-stroke/60 shadow-sm">
              <Image
                src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/65234f803246e2e5ccf42710_Goals.png"
                alt="Goals"
                width={48}
                height={48}
                className="w-12 h-12 mb-6"
              />
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-3">Understanding Your Goals</h3>
              <p className="text-brand-text-dark text-sm leading-relaxed">
                The first step is to sit down with one of our experienced agents for a personalized consultation. Whether you&apos;re looking for a family home or investment property.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-brand-stroke/60 shadow-sm">
              <Image
                src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce6255a39c3d816eca_Propert.png"
                alt="Property"
                width={48}
                height={48}
                className="w-12 h-12 mb-6"
              />
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-3">Finding Your Ideal Property</h3>
              <p className="text-brand-text-dark text-sm leading-relaxed">
                Once we have a clear picture of your requirements, we begin the search for your ideal property across our exclusive portfolio.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-brand-stroke/60 shadow-sm">
              <Image
                src="https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/65234f80b97a83b9c27be182_Deal.png"
                alt="Deal"
                width={48}
                height={48}
                className="w-12 h-12 mb-6"
              />
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-3">Securing the Best Deal</h3>
              <p className="text-brand-text-dark text-sm leading-relaxed">
                When you&apos;ve found the property you love, our skilled negotiators step in to secure the best deal on your behalf with complete peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] mb-2 tracking-tight">
              Team and Agents
            </h2>
            <p className="text-brand-text-dark text-base">Meet our passionate team of real estate professionals.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="border border-brand-stroke/60 rounded-2xl p-6 bg-white hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square rounded-xl overflow-hidden mb-5">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#1d1d1f]">{member.name}</h3>
                <div className="text-brand-blue text-sm font-medium mb-3">{member.role}</div>
                <p className="text-brand-text-dark text-sm leading-relaxed">{member.bio}</p>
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
