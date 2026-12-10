'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  Facebook,
  Globe,
  MessageCircle,
  Music2,
} from 'lucide-react';
import { NAV_ITEMS, SITE_PROFILE } from '@/lib/site-data';

export default function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright + Quick Links */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-xs">
            <span className="text-slate-700 font-medium">
              {SITE_PROFILE.copyright}
            </span>
            <nav
              aria-label="Footer Quick Links"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-slate-500 hover:text-[#F15A24] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Icons + Orange Scroll-To-Top Circle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={SITE_PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-1.5 text-slate-600 hover:text-[#F15A24] transition-colors"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_PROFILE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="p-1.5 text-slate-600 hover:text-[#F15A24] transition-colors"
            >
              <Music2 className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="p-1.5 text-slate-600 hover:text-[#F15A24] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_PROFILE.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              className="p-1.5 text-slate-600 hover:text-[#F15A24] transition-colors"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="ml-2 w-8 h-8 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
