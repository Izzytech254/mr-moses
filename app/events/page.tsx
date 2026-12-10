import type { Metadata } from 'next';
import PageBanner from '@/components/PageBanner';
import EventsClient from '@/components/EventsClient';

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Upcoming engagements and past awards and summits featuring Dr. Moses Mutua Musangi, MBS.',
};

export default function EventsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Engagements & Appearances"
        title="Events"
        description="Upcoming appearances, education conferences, and past national award ceremonies."
      />

      <section className="bg-[#F8FAFC] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EventsClient />
        </div>
      </section>
    </>
  );
}
