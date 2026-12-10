'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { EVENTS_DATA } from '@/lib/site-data';

export default function EventsClient() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const upcomingEvents = EVENTS_DATA.filter((e) => e.status === 'upcoming');
  const pastEvents = EVENTS_DATA.filter((e) => e.status === 'past');

  return (
    <div className="space-y-10">
      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div
          role="tablist"
          aria-label="Event timeline filter"
          className="inline-flex items-center gap-2 p-1.5 bg-white rounded-full border border-slate-200 shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'upcoming'}
            onClick={() => setActiveTab('upcoming')}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'upcoming'
                ? 'bg-[#F15A24] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#0F172A]'
            }`}
          >
            Upcoming Events
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'past'}
            onClick={() => setActiveTab('past')}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'past'
                ? 'bg-[#F15A24] text-white shadow-xs'
                : 'text-slate-700 hover:text-[#0F172A]'
            }`}
          >
            Past Events &amp; Honours ({pastEvents.length})
          </button>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#F15A24] hover:text-[#D94816] transition-colors"
        >
          Invite Dr. Mutua to speak
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Upcoming Tab Content */}
      {activeTab === 'upcoming' && (
        <div role="tabpanel" aria-label="Upcoming Events">
          {upcomingEvents.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-xs space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF3ED] text-[#F15A24] flex items-center justify-center mx-auto">
                <Calendar className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-[#0F172A]">
                  No events yet
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  There are currently no scheduled public appearances or upcoming conferences posted. Check back soon or reach out directly to schedule a speaking engagement, workshop, or curriculum consultation.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors"
                >
                  Request a Booking
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveTab('past')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 hover:border-[#F15A24] text-[#0F172A] text-sm font-bold transition-colors cursor-pointer"
                >
                  View Past Events
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Past Events Tab Content */}
      {activeTab === 'past' && (
        <div
          role="tabpanel"
          aria-label="Past Events and Honours"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {pastEvents.map((event) => (
            <article
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs flex flex-col justify-between"
            >
              <div>
                {event.image && (
                  <div className="relative aspect-[4/3] bg-[#0F172A]">
                    <Image
                      src={event.image}
                      alt={event.imageAlt ?? event.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1.5 text-[#F15A24]">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {event.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {event.venue}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                    {event.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
