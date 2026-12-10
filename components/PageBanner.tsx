import React from 'react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageBanner({
  eyebrow,
  title,
  description,
}: PageBannerProps) {
  return (
    <section className="bg-[#0F172A] text-white py-14 sm:py-20 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="w-8 h-px bg-[#F15A24]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F15A24]">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
