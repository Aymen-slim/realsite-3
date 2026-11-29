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
    title: 'Skyline Penthouse, Chicago',
    address: '789 Skyline Avenue, Chicago, IL 60601',
    price: '$7,000 / month',
    tag: 'For Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_Realestatoe_7.jpg',
    rooms: '3',
    baths: '3',
    sqft: '3,000',
    description:
      'A three-bedroom aerie above the lake. Floor-to-ceiling glass, a wraparound terrace, private elevator arrival, and rooms composed for evening light over Michigan.',
  },
  'retreat-for-rent-in-lake-tahoe': {
    title: 'Forest Retreat, Lake Tahoe',
    address: 'Lake Tahoe, California',
    price: '$4,000 / month',
    tag: 'For Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d82f7aa5558d08706f4d_Thumbnail_Realestatoe_5.jpg',
    rooms: '2',
    baths: '2',
    sqft: '2,200',
    description:
      'Glass toward the pines, radiant stone floors, and a private terrace. A winter house that stays quiet when the mountain is not.',
  },
  'apartment-for-rent-in-san-francisco': {
    title: 'Residence, San Francisco',
    address: '567 Market Street, San Francisco, CA 94103',
    price: '$3,500 / month',
    tag: 'For Rent',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d7d7a22f3b10ad024842_Thumbnail_Realestatoe_4.jpg',
    rooms: '2',
    baths: '2',
    sqft: '1,300',
    description:
      'A considered two-bedroom in the city. High ceilings, a quiet plan, considered appliances, and a view that holds the evening.',
  },
  'cozy-cottage-in-seattle': {
    title: 'Craftsman Cottage, Seattle',
    address: '456 Elmwood Avenue, Seattle, WA 98101',
    price: '$850,000',
    tag: 'For Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d71ff02a9e144a1656f4_Thumbnail_Realestatoe_3.jpg',
    rooms: '2',
    baths: '1',
    sqft: '1,200',
    description:
      'An updated craftsman with a garden, hardwood throughout, and rooms that keep the Pacific light. Small, exact, and finished.',
  },
  'downtown-loft-in-new-york-city': {
    title: 'Downtown Loft, New York',
    address: '101 Pine Street, New York, NY 10001',
    price: '$1,250,000',
    tag: 'For Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8c1c4e9bb62939fbf49_Thumbnail_Realestatoe_8.jpg',
    rooms: '2',
    baths: '2',
    sqft: '1,600',
    description:
      'A Tribeca loft with exposed brick, timber beams, fourteen-foot ceilings, and a kitchen built for daily use rather than display.',
  },
  'luxury-condo-in-miami-beach': {
    title: 'Ocean Condo, Miami Beach',
    address: '123 Ocean Drive, Miami Beach, FL 33139',
    price: '$2,100,000',
    tag: 'For Sale',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8650a3ee96f42d2a44e_Thumbnail_Realestatoe_6.jpg',
    rooms: '3',
    baths: '3',
    sqft: '2,500',
    description:
      'Direct water, an infinity pool, staffed arrival, and rooms arranged toward the Atlantic. Beach living without the performance of it.',
  },
};

export function generateStaticParams() {
  return Object.keys(listingsData).map((slug) => ({ slug }));
}

export default function ListingDetailPage({ params }: { params: { slug: string } }) {
  const listing = listingsData[params.slug] || {
    title: 'Private Residence',
    address: 'By appointment',
    price: 'On request',
    tag: 'Exclusive',
    image: 'https://cdn.prod.website-files.com/652351963246e2e5ccf5e787/6523d8a015d8370397e5096f_Thumbnail_Realestatoe_7.jpg',
    rooms: '3',
    baths: '3',
    sqft: '2,500',
    description: 'A private residence offered by Saturn Estate. Write to us for the full brief.',
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-36 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-[80rem] mx-auto px-[5%]">
          <div className="text-sm text-brand-text-dark mb-8">
            <Link href="/" className="hover:text-brand-ink">Home</Link>
            <span className="mx-2 text-brand-stroke-dark">/</span>
            <Link href="/listing" className="hover:text-brand-ink">Residences</Link>
            <span className="mx-2 text-brand-stroke-dark">/</span>
            <span className="text-brand-ink">{listing.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-gray-100">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  className="object-cover"
                  priority
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-brand-ink text-[11px] tracking-wide uppercase font-semibold px-3.5 py-1.5 rounded-full">
                  {listing.tag}
                </span>
              </div>

              <div>
                <p className="text-brand-text-dark text-sm mb-2">{listing.address}</p>
                <h1 className="font-display text-3xl sm:text-5xl font-medium text-brand-ink mb-6 tracking-tight leading-[1.08]">
                  {listing.title}
                </h1>

                <div className="flex flex-wrap items-center gap-5 py-4 border-y border-brand-stroke text-sm text-brand-text-dark">
                  <div><strong className="text-brand-ink font-semibold">{listing.rooms}</strong> Bedrooms</div>
                  <div className="w-1 h-1 rounded-full bg-brand-blue-tag" />
                  <div><strong className="text-brand-ink font-semibold">{listing.baths}</strong> Bathrooms</div>
                  <div className="w-1 h-1 rounded-full bg-brand-blue-tag" />
                  <div><strong className="text-brand-ink font-semibold">{listing.sqft}</strong> Sq Ft</div>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium text-brand-ink mb-4">About this residence</h2>
                <p className="text-brand-text-dark leading-relaxed text-base md:text-lg font-light">
                  {listing.description}
                </p>
              </div>
            </div>

            <div>
              <div className="sticky top-28 bg-[#f7f8f9] p-8 rounded-3xl space-y-6">
                <div>
                  <div className="text-xs tracking-[0.18em] uppercase text-brand-text-dark mb-2">Asking</div>
                  <div className="font-display text-3xl font-medium text-brand-ink">{listing.price}</div>
                </div>

                <div className="pt-4 border-t border-brand-stroke space-y-3">
                  <h3 className="font-semibold text-brand-ink text-sm">Request a viewing</h3>
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full px-4 py-2.5 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 text-sm"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-2.5 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 text-sm"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="w-full px-4 py-2.5 rounded-2xl border border-brand-stroke bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/30 text-sm"
                  />
                  <button className="w-full bg-brand-navy text-white font-semibold py-3 rounded-full hover:bg-brand-blue transition-colors">
                    Request details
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
