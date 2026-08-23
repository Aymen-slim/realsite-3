import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Questions — Saturn Estate',
  description: 'How buying, selling, and viewings work at Saturn Estate.',
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero
        title="Questions."
        subtitle="The ones that come up before a house is opened."
      />
      <FaqAccordion />
      <Footer />
    </main>
  );
}
