import Image from 'next/image';

const features = [
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce6255a39c3d816eca_Propert.png',
    title: 'Location',
    description:
      'Our properties are strategically located in vibrant neighborhoods, ensuring easy access to local attractions, dining, and for a convenient and exciting lifestyle.',
    delay: 'animate-slide-in-0-4s',
  },
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ced4a92133be2b0e22_Location.png',
    title: 'Property Type',
    description:
      'Discover our diverse range of properties, from modern urban apartments to cozy countryside cottages, each designed to cater to your unique preferences and needs.',
    delay: 'animate-slide-in-0-6s',
  },
  {
    icon: 'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/652248ce144ef340ccbc1799_Amentities.png',
    title: 'Amentities',
    description:
      'Elevate your living experience with our top-notch amenities, including fitness centers, communal spaces, designed to make your stay comfortable and enjoyable.',
    delay: 'animate-slide-in-0-8s',
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-black">
            Diverse Properties, Infinite Possibilities
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center text-center p-4 ${feature.delay}`}
            >
              <div className="mb-4">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-black mb-3">
                {feature.title}
              </h3>
              <p className="text-brand-text-dark text-[15px] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
