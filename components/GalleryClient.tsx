'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '@/lib/site-data';

const INITIAL_BATCH_SIZE = 12;

function getDesktopRowAspectClass(
  photos: GalleryPhoto[],
  index: number
): string {
  const rowStart = Math.floor(index / 3) * 3;
  const rowItems = photos.slice(rowStart, rowStart + 3);
  if (rowItems.length === 0) return 'lg:aspect-[4/5]';
  if (rowItems.every((item) => item.orientation === 'landscape')) {
    return 'lg:aspect-[4/3]';
  }
  if (rowItems.every((item) => item.orientation === 'portrait')) {
    return 'lg:aspect-[3/4]';
  }
  return 'lg:aspect-[4/5]';
}

export default function GalleryClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All Types');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Sync selected category with URL hash on mount and hashchange (e.g. /gallery#awards)
  useEffect(() => {
    const syncFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
      if (!rawHash) {
        setSelectedCategory('All Types');
        return;
      }
      const match = GALLERY_CATEGORIES.find((c) => c.slug === rawHash);
      if (match) {
        setSelectedCategory(match.label);
        setVisibleCount(INITIAL_BATCH_SIZE);
        setLightboxIndex(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectCategory = (category: GalleryCategory, slug: string) => {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_BATCH_SIZE);
    setLightboxIndex(null);
    if (typeof window !== 'undefined') {
      const nextUrl =
        slug === 'all'
          ? window.location.pathname
          : `${window.location.pathname}#${slug}`;
      window.history.replaceState(null, '', nextUrl);
    }
  };

  const filteredPhotos =
    selectedCategory === 'All Types'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  const totalFiltered = filteredPhotos.length;
  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = visibleCount < totalFiltered;

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null || totalFiltered === 0 ? null : (prev + 1) % totalFiltered
    );
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null || totalFiltered === 0
        ? null
        : (prev - 1 + totalFiltered) % totalFiltered
    );
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null || totalFiltered === 0
            ? null
            : (prev + 1) % totalFiltered
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null || totalFiltered === 0
            ? null
            : (prev - 1 + totalFiltered) % totalFiltered
        );
      }
    };
    if (lightboxIndex !== null) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, totalFiltered]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) >= 45) {
      if (delta < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter photo gallery by category"
        className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 sm:pb-0"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.label;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCategory(cat.label, cat.slug)}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#F15A24] text-white shadow-xs'
                  : 'bg-[#E9EEF4] text-slate-700 hover:bg-[#DCE4EE] hover:text-[#0F172A]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Seamless Edge-to-Edge 3-Column Mosaic Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0"
      >
        <AnimatePresence mode="popLayout">
          {visiblePhotos.map((photo, index) => {
            const mobileAspect =
              photo.orientation === 'landscape'
                ? 'aspect-[4/3]'
                : 'aspect-[3/4]';
            const desktopAspect = getDesktopRowAspectClass(
              visiblePhotos,
              index
            );

            return (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden bg-slate-100"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${photo.caption} in lightbox`}
                  className={`group relative block w-full ${mobileAspect} sm:aspect-[4/5] ${desktopAspect} overflow-hidden rounded-none text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F15A24]`}
                >
                  {photo.isPlaceholder ? (
                    <div className="w-full h-full bg-slate-200 flex flex-col items-center justify-center gap-2 text-slate-500 p-6">
                      <ImageIcon className="w-8 h-8" aria-hidden="true" />
                      <span className="text-xs font-semibold text-center">
                        Photo Placeholder
                      </span>
                    </div>
                  ) : (
                    <Image
                      src={photo.thumbnail}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  )}

                  {/* Slate Contrast Hover Overlay with Bottom-Left Caption + Category */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/92 via-[#0F172A]/55 to-[#0F172A]/20 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 sm:p-6"
                  >
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center">
                        {photo.isPlaceholder ? (
                          <Plus className="w-4 h-4" />
                        ) : (
                          <Search className="w-4 h-4" />
                        )}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-lg sm:text-xl font-light text-white leading-snug">
                        {photo.caption}
                      </p>
                      <p className="text-xs font-medium text-[#F15A24]">
                        {photo.category}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Load More Button after First 12 Photos */}
      {hasMore && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) => prev + INITIAL_BATCH_SIZE)
            }
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors shadow-sm cursor-pointer"
          >
            Load More ({filteredPhotos.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Full-Screen Keyboard & Swipe Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox viewer"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-300 tabular-nums">
              <span>
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-white">{activePhoto.category}</span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#F15A24] hover:text-white text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Large Full-Size Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-black/75 border border-white/20 hover:bg-[#F15A24] hover:text-white text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            {activePhoto.isPlaceholder ? (
              <div className="w-full max-w-xl aspect-[4/3] rounded-2xl bg-neutral-900 border border-neutral-700 flex flex-col items-center justify-center gap-3 text-neutral-300 p-8 text-center">
                <ImageIcon className="w-12 h-12 text-neutral-400" aria-hidden="true" />
                <p className="text-base font-semibold">{activePhoto.caption}</p>
                <p className="text-xs text-neutral-400">
                  Add your photograph to replace this placeholder.
                </p>
              </div>
            ) : (
              <div className="relative w-full h-[65vh] sm:h-[75vh]">
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  fill
                  sizes="95vw"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-black/75 border border-white/20 hover:bg-[#F15A24] hover:text-white text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption & Category */}
          <div
            className="max-w-3xl w-full mx-auto text-center text-white space-y-1 pb-2"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm sm:text-base font-semibold">
              {activePhoto.caption}
            </p>
            <p className="text-xs font-medium text-neutral-400">
              {activePhoto.category}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
