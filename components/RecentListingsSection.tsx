import Link from 'next/link';
import Image from 'next/image';

const listings = [
  {
    tag: 'Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_Realestatoe_7.jpg',
    address: '789 Skyline Avenue, Chicago, IL 60601',
    title: 'Penthouse for Rent in Chicago',
    description:
      'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$7,000 / Month',
    rooms: '3',
    baths: '3',
    sqft: '3000',
    slug: 'penthouse-for-rent-in-chicago',
  },
  {
    tag: 'Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d82f7aa5558d08706f4d_Thumbnail_Realestatoe_5.jpg',
    address: '567 Market, San Francisco, CA 94103',
    title: 'Retreat for Rent in Lake Tahoe',
    description:
      'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$4,000 / Month',
    rooms: '2',
    baths: '2',
    sqft: '2200',
    slug: 'retreat-for-rent-in-lake-tahoe',
  },
  {
    tag: 'Rent',
    image:
      'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d7d7a22f3b10ad024842_Thumbnail_Realestatoe_4.jpg',
    address: '567 Street, San Francisco, CA 94103',
    title: 'Apartment for Rent in San Francisco',
    description:
      'This charming cottage features two bedrooms, a spacious living room, and a beautifully landscaped backyard.',
    price: '$3,500 / Month',
    rooms: '2',
    baths: '2',
    sqft: '1300',
    slug: 'apartment-for-rent-in-san-francisco',
  },
];

export default function RecentListingsSection() {
  return (
    <section className="bg-white py-16 md:py-24 border-t border-brand-stroke/40">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-black">
            Recent Listing
          </h2>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {listings.map((listing, idx) => (
            <Link
              key={idx}
              href={`/listing/${listing.slug}`}
              className="group block border border-brand-stroke rounded-xl p-4 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Card Image Wrapper */}
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-4 bg-gray-100">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 bg-brand-blue-tag text-black text-xs font-semibold px-3 py-1 rounded shadow-sm">
                  {listing.tag}
                </span>
              </div>

              {/* Card Content */}
              <div className="text-brand-text-dark text-xs sm:text-sm mb-1 font-normal">
                {listing.address}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black group-hover:text-brand-blue transition-colors mb-2">
                {listing.title}
              </h3>
              <p className="text-brand-text-dark text-sm leading-relaxed line-clamp-2 mb-4">
                {listing.description}
              </p>

              {/* Price */}
              <div className="text-lg font-bold text-black mb-4">
                {listing.price}
              </div>

              {/* Specs Footer */}
              <div className="pt-3 border-t border-brand-stroke flex items-center gap-3 text-xs sm:text-sm text-brand-text-dark font-medium">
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

        {/* View All Button */}
        <div className="mt-12 md:mt-16 text-center">
          <Link
            href="/listing"
            className="inline-flex items-center justify-center bg-brand-blue-tag text-black hover:bg-brand-blue hover:text-white text-sm font-semibold px-8 py-3 rounded-full transition-all duration-200 shadow-sm"
          >
            View all
          </Link>
        </div>
      </div>
    </section>
  );
}
