import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import { ACHIEVEMENTS } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Achievements',
  description:
    'Honours and awards earned by Dr. Moses Mutua Musangi, MBS: Digitally Fit Teacher of the Year 2026, Presidential MBS Award 2025, and AAMECC Network Honours Award.',
};

export default function AchievementsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Honours & Recognition"
        title="Achievements & Awards"
        description="National presidential recognition and continental honours celebrating digital innovation in education, human capital development, and advocacy for the girl-child."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {ACHIEVEMENTS.map((award, index) => {
            const isEven = index % 2 === 0;
            return (
              <article
                key={award.id}
                className="bg-[#F8FAFC] rounded-3xl overflow-hidden border border-slate-200 grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs"
              >
                <div
                  className={`lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] bg-[#0F172A] ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {award.image && (
                    <Image
                      src={award.image}
                      alt={award.imageAlt ?? award.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  )}
                </div>

                <div
                  className={`lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1.5 text-[#F15A24]">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      {award.subtitle}
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="text-slate-600 tabular-nums">
                      {award.year}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight">
                    {award.title}
                  </h2>

                  <p className="text-sm font-semibold text-slate-500">
                    {award.organization}
                  </p>

                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                    {award.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#0F172A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-white">
              Explore Moments From Award Ceremonies
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Browse photographs from the Digitally Fit Summit, AAMECC Honours, and school leadership events.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors whitespace-nowrap"
          >
            Open Photo Gallery
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
