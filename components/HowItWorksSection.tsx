import Image from 'next/image';

const steps = [
  {
    number: '01',
    title: 'Inquire and Inspire',
    description:
      'Take the first step in securing your ideal rental or property by reaching out to us. Your dream property awaits.',
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cd4a92133be876b45_Image_1.jpg',
    alt: 'Team discussing real estate',
  },
  {
    number: '02',
    title: 'Guided Tours, Your Way',
    description:
      'Let us be your personal tour guide, arranging property viewings tailored to your schedule and preferences',
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9c496b7b6fa1c9e9c2_Image_2.jpg',
    alt: 'Modern building interior',
  },
  {
    number: '03',
    title: 'Sealing the Deal, Your Style',
    description:
      "Once you've found your perfect property, we'll handle the details, making it yours in a breeze.",
    image:
      'https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6522aa9cbc8918ca54677bbb_Image_3.jpg',
    alt: 'Real estate closing and key handover',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[80rem] mx-auto px-[5%]">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold text-black mb-4">
            How it works
          </h2>
          <p className="text-brand-text-dark text-base md:text-lg">
            Concise overview of the process involved in buying or selling a property
          </p>
        </div>

        {/* Steps List */}
        <div className="space-y-16 md:space-y-24">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-20 items-center"
            >
              <div className="max-w-md">
                <div className="text-brand-blue text-2xl font-bold mb-3">
                  {step.number}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">
                  {step.title}
                </h3>
                <p className="text-brand-text-dark text-base md:text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="w-full overflow-hidden rounded-xl shadow-md">
                <Image
                  src={step.image}
                  alt={step.alt}
                  width={1232}
                  height={800}
                  className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
