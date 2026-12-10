import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import FocusAreasTabs from '@/components/FocusAreasTabs';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Dr. Moses Mutua Musangi, MBS — Kenyan educationist, researcher, author, and Dean of Curriculum and Digital Literacy at Kasarani Group of Schools International, Nairobi.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FocusAreasTabs />
    </>
  );
}
