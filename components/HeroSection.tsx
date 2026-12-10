import React from 'react';
import Image from 'next/image';
import { SITE_PROFILE } from '@/lib/site-data';

export default function HeroSection() {
  return (
    <section
      aria-label="Hero showcase"
      className="relative min-h-[100dvh] flex overflow-hidden bg-[#555D66] text-white"
    >
      {/* Layer 1 (z-0): Full-Bleed Nairobi City Skyline Backdrop */}
      <Image
        src="/images/nairobi-skyline.jpg"
        alt="Nairobi city skyline"
        fill
        priority
        sizes="100vw"
        referrerPolicy="no-referrer"
        className="object-cover object-center z-0 select-none"
      />

      {/* Layer 2 (z-10): Sifuna-Style Halftone Dotted Atmospheric Overlay & Balanced Contrast Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-slate-800/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(rgba(15,23,42,0.34)_1.2px,transparent_1.2px)] [background-size:6px_6px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-slate-900/55 via-slate-900/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-slate-900/45 via-transparent to-slate-900/35"
      />

      {/* Layer 3 (z-20): Foreground Split — Mid-Left Single-Line Bitter Serif (Left) + Enlarged Trophy Cut-Out (Right) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Mid-Left Vertical Placement Matching Hon. Edwin Sifuna */}
        <div className="lg:col-span-7 flex flex-col justify-center lg:pt-8 pb-4 lg:pb-12 space-y-2.5">
          <h1 className="font-[family-name:var(--font-serif)] text-[clamp(1.65rem,2.75vw,2.5rem)] font-bold tracking-tight leading-[1.15] lg:whitespace-nowrap text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            {SITE_PROFILE.name}
          </h1>

          <div className="space-y-0.5 text-lg sm:text-[1.45rem] font-normal text-white/95 leading-snug drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
            <p>Dean of Curriculum and Digital Literacy</p>
            <p>Kasarani Group of Schools International, Nairobi</p>
          </div>
        </div>

        {/* Right Column: Enlarged Digitally Fit Trophy Cut-Out Portrait Flush at Bottom */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end self-end">
          <Image
            src="/images/hero-portrait.png"
            alt="Dr. Moses Mutua Musangi, MBS holding the Digitally Fit Awards trophy"
            width={900}
            height={1200}
            priority
            sizes="(max-width: 1024px) 440px, 660px"
            referrerPolicy="no-referrer"
            className="w-[350px] sm:w-[460px] lg:w-[580px] xl:w-[650px] max-w-none max-h-[92dvh] h-auto object-contain object-bottom drop-shadow-[0_14px_32px_rgba(15,23,42,0.45)] select-none"
          />
        </div>
      </div>
    </section>
  );
}
