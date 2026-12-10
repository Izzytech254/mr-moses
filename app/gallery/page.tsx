import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import GalleryClient from '@/components/GalleryClient';
import { SITE_PROFILE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: {
    absolute: 'Photo Gallery | Dr. Moses Mutua Musangi, MBS',
  },
  description:
    'Photos of the teaching career, achievements, awards and community work of Dr. Moses Mutua Musangi, MBS.',
};

export default function GalleryPage() {
  return (
    <>
      {/* 1. Full-Width Slate Banner with Orange Label, Heading & Breadcrumb */}
      <section className="bg-[#0F172A] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="w-8 h-px bg-[#F15A24]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F15A24]">
              Gallery
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Photo Gallery
          </h1>

          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#F15A24] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                /
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#F15A24] transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                /
              </li>
              <li aria-current="page" className="text-white font-semibold">
                Photo Gallery
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* 2. Filter Bar & Seamless Edge-to-Edge 3-Column Photo Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryClient />
        </div>
      </section>

      {/* 3. Closing Strip: About Dr. Moses Mutua + Read More Button */}
      <section className="bg-[#0F172A] text-white py-14 sm:py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F15A24]">
              About Dr. Moses Mutua
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {SITE_PROFILE.name}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {SITE_PROFILE.shortBio}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors shadow-sm whitespace-nowrap"
            >
              Read More
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
