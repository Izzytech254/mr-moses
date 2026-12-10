'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Facebook,
  Globe,
  Menu,
  MessageCircle,
  Music2,
  Star,
  X,
} from 'lucide-react';
import { NAV_ITEMS, SITE_PROFILE } from '@/lib/site-data';

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Transparent over the full-screen Nairobi skyline hero on Home before scrolling; crisp white on scroll or subpages
  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`z-40 w-full transition-colors duration-200 ${
        isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-white/98 backdrop-blur-md border-b border-slate-200 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[78px] flex items-center justify-between gap-4">
        {/* Sifuna-Style Larger Leckerli One Orange Script Wordmark with Crisp White Star Accent */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          aria-label="Moses Home"
          className="inline-flex items-center shrink-0"
        >
          <span className="relative inline-block font-[family-name:var(--font-script)] text-[2.5rem] sm:text-[3.1rem] font-normal tracking-normal text-[#F15A24] leading-none whitespace-nowrap select-none">
            Moses
            <Star
              aria-hidden="true"
              className="pointer-events-none absolute top-[0.16em] left-[0.38em] w-[0.18em] h-[0.18em] fill-white text-white"
            />
          </span>
        </Link>

        {/* Right Group: 9 Single-Line Nav Links + Social Icons */}
        <div className="hidden lg:flex items-center gap-6">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-4 xl:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-[11px] xl:text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#F15A24]'
                      : isTransparent
                        ? 'text-white/90 hover:text-white'
                        : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F15A24]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Compact Social Icons */}
          <div
            className={`flex items-center gap-2.5 pl-2 border-l shrink-0 ${
              isTransparent ? 'border-white/30' : 'border-slate-200'
            }`}
          >
            <a
              href={SITE_PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`p-1 transition-colors ${
                isTransparent
                  ? 'text-white/90 hover:text-[#F15A24]'
                  : 'text-slate-700 hover:text-[#F15A24]'
              }`}
            >
              <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE_PROFILE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className={`p-1 transition-colors ${
                isTransparent
                  ? 'text-white/90 hover:text-[#F15A24]'
                  : 'text-slate-700 hover:text-[#F15A24]'
              }`}
            >
              <Music2 className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`p-1 transition-colors ${
                isTransparent
                  ? 'text-white/90 hover:text-[#F15A24]'
                  : 'text-slate-700 hover:text-[#F15A24]'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE_PROFILE.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              className={`p-1 transition-colors ${
                isTransparent
                  ? 'text-white/90 hover:text-[#F15A24]'
                  : 'text-slate-700 hover:text-[#F15A24]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border transition-colors ${
            isTransparent
              ? 'border-white/35 text-white hover:bg-white/10'
              : 'border-slate-300 text-[#0F172A] hover:bg-slate-100'
          }`}
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#F15A24] text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex items-center gap-4 px-3 pt-3 mt-2 border-t border-slate-200 text-slate-700">
              <a
                href={SITE_PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-1.5 hover:text-[#F15A24]"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_PROFILE.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="p-1.5 hover:text-[#F15A24]"
              >
                <Music2 className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-1.5 hover:text-[#F15A24]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_PROFILE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="p-1.5 hover:text-[#F15A24]"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
