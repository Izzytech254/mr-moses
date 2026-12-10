import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, GraduationCap } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import { CAREER_TIMELINE, SITE_PROFILE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Biography and career timeline of Dr. Moses Mutua Musangi, MBS — from PCEA Faith Academy Gilgil and Moi University to Dean of Curriculum at Kasarani Group of Schools International.',
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Biography & Career Journey"
        title="About Dr. Moses Mutua Musangi, MBS"
        description="Educationist, researcher, author, and school leader dedicated to instructional excellence, teacher mentorship, and learner transformation."
      />

      {/* Full Biography Split Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg bg-[#0F172A]">
              <Image
                src="/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.48__3__f77190ef.jpeg"
                alt="Formal portrait of Dr. Moses Mutua Musangi, MBS"
                width={900}
                height={1200}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F15A24]">
                Current Appointment
              </p>
              <p className="font-[family-name:var(--font-playfair)] font-bold text-[#0F172A] text-lg">
                {SITE_PROFILE.title}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F15A24]">
              Profile &amp; Calling
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              A Journey Shaped by Teaching, Leadership, and Service
            </h2>

            <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed">
              <p>{SITE_PROFILE.shortBio}</p>
              <p>
                Dr. Mutua’s career reflects steady growth grounded in real classroom practice. He began teaching while still pursuing his undergraduate studies at Moi University, stepping into the classroom at PCEA Faith Academy in Gilgil to teach Class Eight Mathematics and Science. Those formative days of lesson preparation and learner guidance laid the bedrock for his lifelong dedication to academic rigor.
              </p>
              <p>
                Early on, his leadership capacity led to his appointment as Deputy Headteacher before formally graduating in December 2016. Shortly thereafter, at just 24 years of age, he stepped up to serve as Headteacher—carrying full responsibility for instructional quality, staff development, and school culture.
              </p>
              <p>
                He later spent six dedicated years at St. Peters Elite School, where he rose to become Head of Department, Science. At age 30, he transitioned to Zamzam Academy before assuming his current leadership mandate as Dean of Curriculum at Kasarani Group of Schools International in Nairobi.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/achievements"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors shadow-sm"
              >
                Explore Awards &amp; Honours
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/books"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-300 hover:border-[#F15A24] text-[#0F172A] text-sm font-bold transition-colors"
              >
                Read About Upcoming Book
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chronological Career Timeline Section */}
      <section
        aria-labelledby="timeline-heading"
        className="bg-[#F8FAFC] py-16 sm:py-24 border-t border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F15A24]">
              Milestones
            </p>
            <h2
              id="timeline-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight"
            >
              Career Journey Timeline
            </h2>
            <p className="text-slate-600 text-base">
              Key chapters from undergraduate classroom teaching to senior curriculum leadership in Nairobi.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-300">
            {CAREER_TIMELINE.map((milestone, index) => (
              <div key={milestone.role + index} className="relative">
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[34px] top-6 w-4 h-4 rounded-full bg-[#F15A24] ring-4 ring-[#F8FAFC]"
                />

                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F15A24]">
                    <span>{milestone.period}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      /
                    </span>
                    <span className="text-slate-500 font-semibold normal-case tracking-normal">
                      {milestone.institution}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A]">
                    {milestone.role}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Institutional Feature Strip */}
      <section className="bg-[#0F172A] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-[#F15A24] text-xs font-bold uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Leadership Philosophy</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              “Teaching is more than a profession; it is a journey of sacrifice, continuous learning, leadership, and transformation.”
            </h2>
          </div>
          <div className="md:col-span-5 flex md:justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors"
            >
              Connect with Dr. Mutua
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
