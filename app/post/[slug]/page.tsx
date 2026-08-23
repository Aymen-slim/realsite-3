import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const postsData: Record<string, {
  title: string;
  category: string;
  readTime: string;
  image: string;
  content: string[];
}> = {
  'boost-your-home-value-with-these-renovation-ideas': {
    title: 'Renovations that actually lift a home’s value',
    category: 'Property',
    readTime: '7 min',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_Realestatoe_12.jpg',
    content: [
      'Not every improvement is felt by a buyer. The work that returns is the work that changes how a house is lived in — light, circulation, the kitchen as a room rather than a corridor.',
      'Kitchens still lead. Quartz or stone that will age, cabinetry that sits flush, and cooking that does not announce itself. Spectacle here usually costs more than it returns.',
      'Outdoor rooms matter more than they used to. A covered terrace, a fire that can be used in March, planting that does not ask for a staff. The threshold between inside and out is often the difference.',
      'Quiet systems — lighting, climate, a lock that does not require a performance — add more than they appear to. Buyers now read a house as an instrument.',
    ],
  },
  'investing-in-real-estate-a-beginners-guide': {
    title: 'A first map for real estate investing',
    category: 'Investment',
    readTime: '6 min',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523900ebea7372ec0322796_Thumbnail_Realestatoe_11.jpg',
    content: [
      'Real estate remains one of the more patient ways to hold wealth. The error is treating every house as a trade.',
      'Separate cash flow from appreciation. Rent that covers the note is resilience. Appreciation is the long story — useful, but not a plan by itself.',
      'Read the street before the brochure. Schools, employment, and what the city is actually building next door still decide more than finishes.',
      'Leverage is a tool. Fixed-rate debt, a reserve, and a ratio you can sleep through. That is the whole of it.',
    ],
  },
  'top-10-tips-for-first-time-homebuyers': {
    title: 'Notes for first-time buyers',
    category: 'Guidance',
    readTime: '5 min',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523898daeeb16df64803930_Thumbnail_Realestatoe_10.jpg',
    content: [
      'The first house is rarely the last. That is not a reason to be careless — it is a reason to be exact about what you can carry.',
      'Get pre-approved before you look. A letter changes how a seller reads you, and it keeps the search inside a number you have already accepted.',
      'Budget two to five percent beyond the price for closing, inspections, and the first things that will inevitably need doing.',
      'Do not skip the inspector. Structure and systems are not feelings. They are the part of the house that will still be there when the furniture is not.',
    ],
  },
  'navigating-the-luxury-real-estate-market': {
    title: 'On buying in the luxury market',
    category: 'Luxury',
    readTime: '8 min',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_Realestatoe_7.jpg',
    content: [
      'A luxury purchase is less about inventory and more about access: off-market houses, zoning that actually permits the dock, and a reading of the architecture that will still hold in ten years.',
      'We treat these acquisitions as private work. The brief is discretion, and the diligence is the product.',
    ],
  },
  'the-future-of-real-estate-trends-to-watch-in-2023': {
    title: 'What is changing in how we live',
    category: 'Trends',
    readTime: '6 min',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8650a3ee96f42d2a44e_Thumbnail_Realestatoe_6.jpg',
    content: [
      'The work we are seeing now is quieter: rooms that borrow from the landscape, materials that do not exhaust the site, and wellness treated as plan rather than amenity list.',
      'Water remains the constant. Buyers still pay for a horizon they do not have to share.',
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(postsData).map((slug) => ({ slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = postsData[params.slug] || {
    title: 'From the journal',
    category: 'Notes',
    readTime: '5 min',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_Realestatoe_12.jpg',
    content: ['A note from the Saturn Estate studio.'],
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <article className="pt-36 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-[5%]">
          <div className="text-sm text-brand-text-dark mb-8">
            <Link href="/" className="hover:text-brand-ink">Home</Link>
            <span className="mx-2 text-brand-stroke-dark">/</span>
            <Link href="/blog" className="hover:text-brand-ink">Journal</Link>
            <span className="mx-2 text-brand-stroke-dark">/</span>
            <span className="text-brand-ink">{post.title}</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-brand-blue font-semibold text-xs tracking-wide uppercase">{post.category}</span>
            <span className="text-brand-text-dark text-xs">{post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-medium text-brand-ink tracking-tight mb-10 leading-[1.08]">
            {post.title}
          </h1>

          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-12 bg-gray-100">
            <Image src={post.image} alt={post.title} fill className="object-cover" priority />
          </div>

          <div className="space-y-6">
            {post.content.map((p) => (
              <p key={p} className="text-base sm:text-lg text-brand-text-dark leading-relaxed font-light">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-brand-stroke">
            <Link href="/blog" className="inline-flex items-center font-semibold text-brand-navy hover:text-brand-blue">
              ← All articles
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
