import type { Metadata } from 'next';
import PageBanner from '@/components/PageBanner';
import InsightsClient from '@/components/InsightsClient';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Articles and essays by Dr. Moses Mutua Musangi, MBS on instructional leadership, curriculum development, and digital literacy in education.',
};

export default function InsightsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Articles & Commentary"
        title="Insights"
        description="Reflections and practical perspectives on educational leadership, curriculum coherence, teacher mentorship, and digital literacy."
      />

      <section className="bg-[#F8FAFC] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InsightsClient />
        </div>
      </section>
    </>
  );
}
