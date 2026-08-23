import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact — Saturn Estate',
  description: 'Arrange a private viewing or list a residence with Saturn Estate.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <ContactForm />
      <Footer />
    </main>
  );
}
