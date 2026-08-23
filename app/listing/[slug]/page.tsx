import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const listingsData: Record<string, {
  title: string;
  address: string;
  price: string;
  tag: string;
  image: string;
  rooms: string;
  baths: string;
  sqft: string;
  description: string;
}> = {
  'penthouse-for-rent-in-chicago': {
    title: 'Penthouse for Rent in Chicago',
    address: '789 Skyline Avenue, Chicago, IL 60601',
    price: '$7,000 / Month',
    tag: 'Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_SaturnEstate_7.jpg',
    rooms: '3',
    baths: '3',
    sqft: '3000',
    description: 'This magnificent luxury penthouse offers floor-to-ceiling panoramic views of Chicago skyline and Lake Michigan. Custom designer finishes, private elevator access, and a wraparound terrace.',
  },
  'retreat-for-rent-in-lake-tahoe': {
    title: 'Retreat for Rent in Lake Tahoe',
    address: '567 Market, San Francisco, CA 94103',
    price: '$4,000 / Month',
    tag: 'Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d82f7aa5558d08706f4d_Thumbnail_SaturnEstate_5.jpg',
    rooms: '2',
    baths: '2',
    sqft: '2200',
    description: 'Escape to serenity in this modern architectural retreat near Lake Tahoe. Features radiant heated stone floors, expansive glass windows overlooking pine forests, and a private hot tub.',
  },
  'apartment-for-rent-in-san-francisco': {
    title: 'Apartment for Rent in San Francisco',
    address: '567 Street, San Francisco, CA 94103',
    price: '$3,500 / Month',
    tag: 'Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d7d7a22f3b10ad024842_Thumbnail_SaturnEstate_4.jpg',
    rooms: '2',
    baths: '2',
    sqft: '1300',
    description: 'Modern luxury apartment in the heart of San Francisco. High ceilings, stainless steel appliances, smart home automation, and stunning city views.',
  },
  'cozy-cottage-in-seattle': {
    title: 'Cozy Cottage in Seattle',
    address: '456 Elmwood Avenue, Seattle, WA 98101',
    price: '$850,000',
    tag: 'Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d71ff02a9e144a1656f4_Thumbnail_SaturnEstate_3.jpg',
    rooms: '2',
    baths: '1',
    sqft: '1200',
    description: 'Charming updated craftsman cottage featuring lush landscaped gardens, custom hardwood flooring, and light-filled open concept living.',
  },
  'downtown-loft-in-new-york-city': {
    title: 'Downtown Loft in New York City',
    address: '101 Pine Street, New York, NY 10001',
    price: '$1,250,000',
    tag: 'Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8c1c4e9bb62939fbf49_Thumbnail_SaturnEstate_8.jpg',
    rooms: '2',
    baths: '2',
    sqft: '1600',
    description: 'Authentic Tribeca-style loft with exposed brick walls, timber beams, 14-foot ceilings, and top-of-the-line European kitchen appliances.',
  },
  'luxury-condo-in-miami-beach': {
    title: 'Luxury Condo in Miami Beach',
    address: '123 Ocean Drive, Miami Beach, FL 33139',
    price: '$2,100,000',
    tag: 'Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8650a3ee96f42d2a44e_Thumbnail_SaturnEstate_6.jpg',
    rooms: '3',
    baths: '3',
    sqft: '2500',
    description: 'Unrivaled beachfront living with direct ocean access, infinity pool, 24/7 concierge, and bespoke Italian furnishings.',
  },
};

export function generateStaticParams() {
  return Object.keys(listingsData).map((slug) => ({ slug }));
}

export default function ListingDetailPage({ params }: { params: { slug: string } }) {
  const listing = listingsData[params.slug] || {
    title: 'Luxury Property',
    address: 'Premier Location',
    price: 'Contact for Price',
    tag: 'Exclusive',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_SaturnEstate_7.jpg',
    rooms: '3',
    baths: '3',
    sqft: '2500',
    description: 'Exclusive luxury residence tailored for refined living and contemporary comfort.',
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          {/* Breadcrumbs */}
          <div className="text-sm text-brand-text-dark mb-6">
            <Link href="/" className="hover:text-black">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/listing" className="hover:text-black">Listing</Link>
            <span className="mx-2">/</span>
            <span className="text-black font-medium">{listing.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left 2 Cols: Images & Details */}
            <div className="lg:col-span-2 space-y-8">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  className="object-cover"
                  priority
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-black text-sm font-semibold px-4 py-1.5 rounded-lg shadow-md">
                  {listing.tag}
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f] mb-2">
                  {listing.title}
                </h1>
                <p className="text-brand-text-dark text-base mb-6">
                  {listing.address}
                </p>

                <div className="flex items-center gap-6 py-4 border-y border-brand-stroke text-sm sm:text-base text-brand-text-dark font-medium">
                  <div><strong className="text-black">{listing.rooms}</strong> Bedrooms</div>
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-tag" />
                  <div><strong className="text-black">{listing.baths}</strong> Bathrooms</div>
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-tag" />
                  <div><strong className="text-black">{listing.sqft}</strong> Sq Ft</div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#1d1d1f] mb-4">About this property</h2>
                <p className="text-brand-text-dark leading-relaxed text-base">
                  {listing.description}
                </p>
              </div>
            </div>

            {/* Right Col: Inquiry Box */}
            <div>
              <div className="sticky top-32 bg-white p-8 rounded-2xl border border-brand-stroke/70 shadow-xl space-y-6">
                <div>
                  <div className="text-sm text-brand-text-dark mb-1">Pricing</div>
                  <div className="text-3xl font-bold text-brand-blue">{listing.price}</div>
                </div>

                <div className="pt-4 border-t border-brand-stroke space-y-4">
                  <h3 className="font-bold text-[#1d1d1f]">Schedule a Tour</h3>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm"
                  />
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-stroke focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm"
                  />
                  <button className="w-full bg-brand-blue text-white font-semibold py-3 rounded-full hover:bg-brand-blue/90 transition-all shadow-md">
                    Request Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
