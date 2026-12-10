import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import { BOOK_DATA } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Books',
  description:
    'My Life as a Teacher — forthcoming autobiography by Dr. Moses Mutua Musangi, MBS. Manuscript in progress.',
};

export default function BooksPage() {
  return (
    <>
      <PageBanner
        eyebrow="Publications & Authorship"
        title="Books"
        description="Reflections on teaching, sacrifice, continuous learning, and leadership in Kenyan education."
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Book Cover Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-[#F8FAFC]">
              <Image
                src={BOOK_DATA.coverImage}
                alt={BOOK_DATA.coverAlt}
                width={896}
                height={1200}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="mt-4 text-xs font-medium text-slate-500 text-center">
              Cover Preview · Manuscript in Progress
            </p>
          </div>

          {/* Book Details Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              <span className="text-[#F15A24]">{BOOK_DATA.status}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Autobiography</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{BOOK_DATA.manuscriptNote}</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl sm:text-5xl font-bold text-[#0F172A] tracking-tight">
                {BOOK_DATA.title}
              </h2>
              <p className="text-base sm:text-lg font-semibold text-slate-600">
                {BOOK_DATA.subtitle}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {BOOK_DATA.summary}
            </p>

            {/* Central Message */}
            <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F15A24]">
                Central Message
              </p>
              <blockquote className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold leading-snug">
                “{BOOK_DATA.centralMessage}”
              </blockquote>
            </div>

            {/* Key Themes */}
            <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 space-y-4 border border-slate-200">
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F15A24]" aria-hidden="true" />
                Inside the Manuscript
              </h3>
              <ul className="space-y-3">
                {BOOK_DATA.themes.map((theme) => (
                  <li
                    key={theme}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#F15A24] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors shadow-sm"
              >
                Request Release Updates
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-300 hover:border-[#F15A24] text-[#0F172A] text-sm font-bold transition-colors"
              >
                Read Career Timeline
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
