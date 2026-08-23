import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';

const allBlogs = [
  {
    title: 'Renovations that actually lift a home’s value',
    category: 'Property',
    readTime: '7 min',
    excerpt: 'The work that changes how a house is felt — and what a buyer will pay for that feeling.',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d0164eb02bed57e36530_Thumbnail_Realestatoe_12.jpg',
    slug: 'boost-your-home-value-with-these-renovation-ideas',
  },
  {
    title: 'A first map for real estate investing',
    category: 'Investment',
    readTime: '6 min',
    excerpt: 'Cash flow, appreciation, and the few numbers that matter before you write an offer.',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523900ebea7372ec0322796_Thumbnail_Realestatoe_11.jpg',
    slug: 'investing-in-real-estate-a-beginners-guide',
  },
  {
    title: 'Notes for first-time buyers',
    category: 'Guidance',
    readTime: '5 min',
    excerpt: 'Pre-approval, inspections, and the reserves people forget until it is too late.',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523898daeeb16df64803930_Thumbnail_Realestatoe_10.jpg',
    slug: 'top-10-tips-for-first-time-homebuyers',
  },
  {
    title: 'On buying in the luxury market',
    category: 'Luxury',
    readTime: '8 min',
    excerpt: 'Discretion, off-market access, and the due diligence a generational house actually requires.',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_Realestatoe_7.jpg',
    slug: 'navigating-the-luxury-real-estate-market',
  },
  {
    title: 'What is changing in how we live',
    category: 'Trends',
    readTime: '6 min',
    excerpt: 'Biophilic rooms, quieter energy, and the retreat to water — the shifts we are seeing in new work.',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8650a3ee96f42d2a44e_Thumbnail_Realestatoe_6.jpg',
    slug: 'the-future-of-real-estate-trends-to-watch-in-2023',
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero title="Journal." />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {allBlogs.map((blog) => (
              <article key={blog.slug} className="group">
                <Link href={`/post/${blog.slug}`} className="block">
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-gray-100">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-brand-blue font-semibold text-xs tracking-wide uppercase">{blog.category}</span>
                    <span className="text-brand-text-dark text-xs">{blog.readTime}</span>
                  </div>
                  <h2 className="font-display text-[1.55rem] font-medium text-brand-ink group-hover:text-brand-navy transition-colors mb-2 leading-snug">
                    {blog.title}
                  </h2>
                  <p className="text-brand-text-dark text-sm leading-relaxed mb-4 font-light">{blog.excerpt}</p>
                  <span className="inline-flex items-center text-sm font-semibold text-brand-ink">
                    Read
                    <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
