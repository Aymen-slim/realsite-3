import Navbar from '@/components/Navbar';
import AppleVideoHero from '@/components/AppleVideoHero';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import PenthouseVideoSection from '@/components/PenthouseVideoSection';
import RecentListingsSection from '@/components/RecentListingsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BlogSection from '@/components/BlogSection';
import CtaSection from '@/components/CtaSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col relative">
      {/* Pure Transparent Navigation Bar */}
      <Navbar />

      {/* Apple-Style Scroll-Scrubbed Video Hero Section */}
      <AppleVideoHero />

      {/* Main Content Sections */}
      <FeaturesSection />
      <HowItWorksSection />

      {/* Apple-Style Scroll-Scrubbed Penthouse Terrace Video Section */}
      <PenthouseVideoSection />

      <RecentListingsSection />
      <TestimonialsSection />
      <BlogSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
