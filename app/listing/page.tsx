import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const allListings = [
  {
    tag: 'Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_SaturnEstate_7.jpg',
    address: '789 Skyline Avenue, Chicago, IL 60601',
    title: 'Penthouse for Rent in Chicago',
    description: 'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$7,000 / Month',
    rooms: '3',
    baths: '3',
    sqft: '3000',
    slug: 'penthouse-for-rent-in-chicago',
  },
  {
    tag: 'Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d82f7aa5558d08706f4d_Thumbnail_SaturnEstate_5.jpg',
    address: '567 Market, San Francisco, CA 94103',
    title: 'Retreat for Rent in Lake Tahoe',
    description: 'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$4,000 / Month',
    rooms: '2',
    baths: '2',
    sqft: '2200',
    slug: 'retreat-for-rent-in-lake-tahoe',
  },
  {
    tag: 'Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d7d7a22f3b10ad024842_Thumbnail_SaturnEstate_4.jpg',
    address: '567 Street, San Francisco, CA 94103',
    title: 'Apartment for Rent in San Francisco',
    description: 'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$3,500 / Month',
    rooms: '2',
    baths: '2',
    sqft: '1300',
    slug: 'apartment-for-rent-in-san-francisco',
  },
  {
    tag: 'Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d71ff02a9e144a1656f4_Thumbnail_SaturnEstate_3.jpg',
    address: '456 Elmwood Avenue, Seattle, WA 98101',
    title: 'Cozy Cottage in Seattle',
    description: 'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$850,000',
    rooms: '2',
    baths: '1',
    sqft: '1200',
    slug: 'cozy-cottage-in-seattle',
  },
  {
    tag: 'Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8c1c4e9bb62939fbf49_Thumbnail_SaturnEstate_8.jpg',
    address: '101 Pine Street, New York, NY 10001',
    title: 'Downtown Loft in New York City',
    description: 'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$1,250,000',
    rooms: '2',
    baths: '2',
    sqft: '1600',
    slug: 'downtown-loft-in-new-york-city',
  },
  {
    tag: 'Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8650a3ee96f42d2a44e_Thumbnail_SaturnEstate_6.jpg',
    address: '123 Ocean Drive, Miami Beach, FL 33139',
    title: 'Luxury Condo in Miami Beach',
    description: 'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$2,100,000',
    rooms: '3',
    baths: '3',
    sqft: '2500',
    slug: 'luxury-condo-in-miami-beach',
  },
];

export default function ListingPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="bg-brand-blue pt-36 pb-20 md:pt-44 md:pb-24 text-white text-center">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Browse Properties
          </h1>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal">
            Explore our curated portfolio of luxury waterfront villas, penthouses, and residences.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allListings.map((listing, idx) => (
              <Link
                key={idx}
                href={`/listing/${listing.slug}`}
                className="group block border border-brand-stroke/70 rounded-2xl p-4 bg-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-brand-blue/30"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <Image
                    src={listing.image}
                    alt={listing.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-black text-xs font-semibold px-3.5 py-1 rounded-md shadow-md">
                    {listing.tag}
                  </span>
                </div>

                <div className="text-brand-text-dark text-xs sm:text-sm mb-1">
                  {listing.address}
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1d1d1f] group-hover:text-brand-blue transition-colors mb-2">
                  {listing.title}
                </h2>
                <p className="text-brand-text-dark text-sm leading-relaxed line-clamp-2 mb-4">
                  {listing.description}
                </p>

                <div className="text-lg font-bold text-[#1d1d1f] mb-4">
                  {listing.price}
                </div>

                <div className="pt-3 border-t border-brand-stroke/60 flex items-center gap-3 text-xs sm:text-sm text-brand-text-dark font-medium">
                  <div className="flex items-center gap-1">
                    <span>{listing.rooms}</span>
                    <span>Rooms</span>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-tag" />
                  <div className="flex items-center gap-1">
                    <span>{listing.baths}</span>
                    <span>Baths</span>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-tag" />
                  <div className="flex items-center gap-1">
                    <span>{listing.sqft}</span>
                    <span>Sq Ft</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
