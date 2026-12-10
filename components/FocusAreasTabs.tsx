'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FOCUS_AREAS } from '@/lib/site-data';

export default function FocusAreasTabs() {
  const [activeId, setActiveId] = useState(FOCUS_AREAS[0].id);
  const activeArea =
    FOCUS_AREAS.find((item) => item.id === activeId) ?? FOCUS_AREAS[0];

  return (
    <section
      aria-labelledby="focus-areas-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="focus-areas-heading"
          className="font-[family-name:var(--font-playfair)] text-center text-3xl sm:text-4xl font-bold text-[#F15A24] tracking-tight mb-10"
        >
          My Agenda &amp; Focus Areas
        </h2>

        {/* Rectangular Sifuna-Style Topic Tabs */}
        <div
          role="tablist"
          aria-label="Educational Focus Areas"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12"
        >
          {FOCUS_AREAS.map((area) => {
            const isSelected = area.id === activeId;
            return (
              <button
                key={area.id}
                role="tab"
                id={`tab-${area.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${area.id}`}
                type="button"
                onClick={() => setActiveId(area.id)}
                className={`px-5 py-3 rounded text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#F15A24] text-white shadow-xs'
                    : 'bg-[#E9EEF4] text-[#1E293B] hover:bg-[#DCE4EE] hover:text-[#0F172A]'
                }`}
              >
                {area.title}
              </button>
            );
          })}
        </div>

        {/* Clean Unboxed Content Area directly on White Canvas */}
        <div className="max-w-4xl mx-auto min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeArea.id}
              role="tabpanel"
              id={`panel-${activeArea.id}`}
              aria-labelledby={`tab-${activeArea.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-[1.75rem] font-bold text-[#F15A24] leading-snug">
                {activeArea.title}
              </h3>
              <p className="text-slate-800 text-base sm:text-[17px] font-medium leading-relaxed">
                {activeArea.heading}
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {activeArea.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
