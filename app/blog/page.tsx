import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const allBlogs = [
  {
    title: 'Boost your home Value with These Renovation Ideas',
    category: 'Property',
    readTime: '7 min read',
    excerpt: "Planning to sell your home? Saturn Estate offers valuable insights into home renovations that can significantly increase your property's value",
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_SaturnEstate_12.jpg',
    slug: 'boost-your-home-value-with-these-renovation-ideas',
  },
  {
    title: "Investing in Real Estate: A Beginner's Guide",
    category: 'Investment',
    readTime: '6 min read',
    excerpt: "Our experts at Saturn Estate share their top 10 tips to help first-time homebuyers navigate the process with confidence. From budgeting to negotiating, we've got you covered.",
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523900ebea7372ec0322796_Thumbnail_SaturnEstate_11.jpg',
    slug: 'investing-in-real-estate-a-beginners-guide',
  },
  {
    title: 'Top 10 Tips for First-Time Homebuyers',
    category: 'Tips',
    readTime: '5 min read',
    excerpt: "Our experts at Saturn Estate share their top 10 tips to help first-time homebuyers navigate the process with confidence. From budgeting to negotiating, we've got you covered.",
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523898daeeb16df64803930_Thumbnail_SaturnEstate_10.jpg',
    slug: 'top-10-tips-for-first-time-homebuyers',
  },
  {
    title: 'Navigating the Luxury Real Estate Market',
    category: 'Luxury',
    readTime: '8 min read',
    excerpt: 'Key strategies for high-net-worth acquisitions and identifying properties with generational value retention.',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_SaturnEstate_7.jpg',
    slug: 'navigating-the-luxury-real-estate-market',
  },
  {
    title: 'The Future of Real Estate Trends to Watch in 2023',
    category: 'Trends',
    readTime: '6 min read',
    excerpt: 'From sustainable smart architecture to waterfront retreats, explore the emerging trends reshaping modern living.',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8650a3ee96f42d2a44e_Thumbnail_SaturnEstate_6.jpg',
    slug: 'the-future-of-real-estate-trends-to-watch-in-2023',
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="bg-brand-blue pt-36 pb-20 md:pt-44 md:pb-24 text-white text-center">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Insights &amp; Articles
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal">
            Market analysis, buying guides, and architectural inspiration from our real estate experts.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allBlogs.map((blog, idx) => (
              <article
                key={idx}
                className="group flex flex-col justify-between p-4 rounded-2xl transition-all duration-500 hover:bg-slate-50/80 hover:shadow-xl"
              >
                <div>
                  <Link
                    href={`/post/${blog.slug}`}
                    className="block relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-gray-100 shadow-md"
                  >
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </Link>

                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-brand-blue font-semibold text-sm">
                      {blog.category}
                    </span>
                    <span className="text-brand-text-dark text-xs font-medium">
                      {blog.readTime}
                    </span>
                  </div>

                  <Link href={`/post/${blog.slug}`}>
                    <h2 className="text-lg md:text-xl font-bold text-[#1d1d1f] group-hover:text-brand-blue transition-colors mb-3 leading-snug">
                      {blog.title}
                    </h2>
                  </Link>

                  <p className="text-brand-text-dark text-sm leading-relaxed mb-6">
                    {blog.excerpt}
                  </p>
                </div>

                <div>
                  <Link
                    href={`/post/${blog.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-[#1d1d1f] group-hover:text-brand-blue transition-colors"
                  >
                    <span>Read more</span>
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
