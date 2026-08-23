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
    title: 'Boost your home Value with These Renovation Ideas',
    category: 'Property',
    readTime: '7 min read',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_SaturnEstate_12.jpg',
    content: [
      'Planning to sell your home or looking to build equity for the future? Strategic renovations can drastically elevate both your quality of life and your resale valuation.',
      '1. Kitchen Modernization: The kitchen remains the epicenter of residential value. Upgrading to quartz countertops, integrated cabinetry, and high-efficiency induction cooktops delivers strong returns.',
      '2. Outdoor Living Spaces: Seamless indoor-outdoor transitions with covered patios, architectural fire pits, and drought-tolerant landscaping make a lasting impression on prospective buyers.',
      '3. Smart Home Infrastructure: Integrating automated lighting, climate control, and enterprise-grade security systems adds contemporary appeal and energy efficiency.',
    ],
  },
  'investing-in-real-estate-a-beginners-guide': {
    title: "Investing in Real Estate: A Beginner's Guide",
    category: 'Investment',
    readTime: '6 min read',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523900ebea7372ec0322796_Thumbnail_SaturnEstate_11.jpg',
    content: [
      'Real estate continues to be one of the most reliable vehicles for long-term wealth preservation and appreciation.',
      'Understanding Cash Flow vs. Appreciation: While capital appreciation builds long-term net worth, consistent rental cash flow ensures financial resilience against economic fluctuations.',
      'Location Metrics: Analyze municipal infrastructure development, school district ratings, and employment growth vectors before committing capital.',
      'Leverage and Financing: Explore fixed-rate mortgages and private banking instruments to optimize your debt-to-equity ratio.',
    ],
  },
  'top-10-tips-for-first-time-homebuyers': {
    title: 'Top 10 Tips for First-Time Homebuyers',
    category: 'Tips',
    readTime: '5 min read',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523898daeeb16df64803930_Thumbnail_SaturnEstate_10.jpg',
    content: [
      'Stepping into homeownership is an exciting milestone. Here is our curated guide to navigating the market confidently.',
      '1. Get Pre-Approved Early: A strong pre-approval letter gives you negotiating leverage and defines your purchasing boundaries.',
      '2. Factor in Closing and Maintenance Reserves: Budget an additional 2-5% for escrow, title fees, inspections, and initial adjustments.',
      '3. Never Skip Professional Inspections: Detailed structural and HVAC evaluations can save thousands down the road.',
    ],
  },
  'navigating-the-luxury-real-estate-market': {
    title: 'Navigating the Luxury Real Estate Market',
    category: 'Luxury',
    readTime: '8 min read',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_SaturnEstate_7.jpg',
    content: [
      'Luxury real estate demands discrete representation, off-market access, and comprehensive architectural due diligence.',
      'From waterfront zoning rights to private dock permits, our advisory group delivers precision insights for generational estate acquisitions.',
    ],
  },
  'the-future-of-real-estate-trends-to-watch-in-2023': {
    title: 'The Future of Real Estate Trends to Watch in 2023',
    category: 'Trends',
    readTime: '6 min read',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8650a3ee96f42d2a44e_Thumbnail_SaturnEstate_6.jpg',
    content: [
      'Biophilic architecture, carbon-neutral residential materials, and integrated wellness suites are defining the pinnacle of new construction.',
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(postsData).map((slug) => ({ slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = postsData[params.slug] || {
    title: 'Real Estate Article',
    category: 'Insights',
    readTime: '5 min read',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_SaturnEstate_12.jpg',
    content: ['Explore insights and strategies from our team of real estate experts.'],
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <article className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-4xl mx-auto px-[5%]">
          {/* Breadcrumbs */}
          <div className="text-sm text-brand-text-dark mb-6">
            <Link href="/" className="hover:text-black">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-black">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-black font-medium">{post.title}</span>
          </div>

          <div className="flex items-center space-x-3 mb-4">
            <span className="text-brand-blue font-semibold text-sm">{post.category}</span>
            <span className="text-brand-text-dark text-xs font-medium">{post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-[#1d1d1f] tracking-tight mb-8 leading-tight">
            {post.title}
          </h1>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-xl mb-12 bg-gray-100">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg max-w-none text-[#333333] space-y-6 leading-relaxed">
            {post.content.map((p, idx) => (
              <p key={idx} className="text-base sm:text-lg text-brand-text-dark leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-brand-stroke">
            <Link
              href="/blog"
              className="inline-flex items-center font-semibold text-brand-blue hover:underline"
            >
              ← Back to all articles
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
