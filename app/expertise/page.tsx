import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Users,
} from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import { EXPERTISE_ITEMS, type ExpertiseItem } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Expertise',
  description:
    'Core areas of expertise of Dr. Moses Mutua Musangi, MBS: instructional leadership, curriculum development, teacher mentorship, educational research, digital literacy, school leadership, and Mathematics & Science teaching.',
};

function ExpertiseIcon({ name }: { name: ExpertiseItem['iconName'] }) {
  const iconProps = { className: 'w-6 h-6', 'aria-hidden': true as const };
  switch (name) {
    case 'Compass':
      return <Compass {...iconProps} />;
    case 'Layers':
      return <Layers {...iconProps} />;
    case 'Users':
      return <Users {...iconProps} />;
    case 'BookOpen':
      return <BookOpen {...iconProps} />;
    case 'Cpu':
      return <Cpu {...iconProps} />;
    case 'GraduationCap':
      return <GraduationCap {...iconProps} />;
    case 'Calculator':
      return <Calculator {...iconProps} />;
  }
}

export default function ExpertisePage() {
  return (
    <>
      <PageBanner
        eyebrow="Competencies & Practice"
        title="Areas of Expertise"
        description="Seven pillars forged through hands-on classroom instruction, science department leadership, school administration, and academic research."
      />

      <section className="bg-[#F8FAFC] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERTISE_ITEMS.map((item, idx) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#FFF3ED] text-[#F15A24] flex items-center justify-center">
                      <ExpertiseIcon name={item.iconName} />
                    </div>
                    <span className="text-xs font-bold text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#0F172A]">
                    {item.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}

            {/* Consultation Card Filling the 8th Grid Slot Cleanly */}
            <div className="bg-[#0F172A] text-white rounded-2xl p-8 flex flex-col justify-between gap-6 shadow-md">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#F15A24]">
                  Advisory &amp; Workshops
                </p>
                <h2 className="text-2xl font-bold text-white">
                  Collaborate With Dr. Mutua
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Available for curriculum audits, teacher mentorship workshops, digital literacy training, and educational leadership keynotes.
                </p>
              </div>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors"
                >
                  Request Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
