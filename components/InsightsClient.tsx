'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, X } from 'lucide-react';
import { INSIGHT_POSTS, type InsightPost } from '@/lib/site-data';

export default function InsightsClient() {
  const [selectedPost, setSelectedPost] = useState<InsightPost | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPost(null);
      }
    };
    if (selectedPost) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPost]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {INSIGHT_POSTS.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[4/3] bg-[#0F172A] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className="text-[#F15A24]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-xl font-bold text-[#0F172A] leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
              <button
                type="button"
                onClick={() => setSelectedPost(post)}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#F15A24] hover:text-[#D94816] transition-colors cursor-pointer"
              >
                Read more
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Full Article Modal Reader */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 sm:px-8 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 truncate">
                <span className="text-[#F15A24]">{selectedPost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedPost.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0F172A] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <h2
                id="article-modal-title"
                className="text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight"
              >
                {selectedPost.title}
              </h2>

              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0F172A]">
                <Image
                  src={selectedPost.image}
                  alt={selectedPost.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed">
                {selectedPost.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
