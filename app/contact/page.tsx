import type { Metadata } from 'next';
import {
  ExternalLink,
  Facebook,
  Globe,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
} from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import ContactForm from '@/components/ContactForm';
import { SITE_PROFILE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Dr. Moses Mutua Musangi, MBS via direct inquiry form, phone (+254 797 182 543), WhatsApp, Facebook, TikTok, or mosesnicky.ac.ke.',
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Connect & Collaborate"
        title="Get in Touch"
        description="Reach out for educational leadership consultations, curriculum development, teacher mentorship workshops, and speaking invitations."
      />

      <section className="bg-[#F8FAFC] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0F172A] text-white rounded-3xl p-8 space-y-6 shadow-md">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F15A24]">
                  Direct Channels
                </p>
                <h2 className="text-2xl font-bold text-white">
                  {SITE_PROFILE.name}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {SITE_PROFILE.title}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-800">
                <a
                  href={`tel:${SITE_PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 text-slate-200 hover:text-white transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-[#F15A24] shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="text-sm font-bold">{SITE_PROFILE.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 text-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-[#F15A24] shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Base</p>
                    <p className="text-sm font-bold">{SITE_PROFILE.location}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={SITE_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[#0F172A]">
                Official Profiles &amp; Web
              </h3>
              <div className="space-y-3">
                <a
                  href={SITE_PROFILE.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF3ED] transition-colors text-sm font-semibold text-[#0F172A]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Facebook className="w-4 h-4 text-[#F15A24]" aria-hidden="true" />
                    Facebook — mutua.musangi
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={SITE_PROFILE.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF3ED] transition-colors text-sm font-semibold text-[#0F172A]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Music2 className="w-4 h-4 text-[#F15A24]" aria-hidden="true" />
                    TikTok — @nickymoses2
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={SITE_PROFILE.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF3ED] transition-colors text-sm font-semibold text-[#0F172A]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Globe className="w-4 h-4 text-[#F15A24]" aria-hidden="true" />
                    www.mosesnicky.ac.ke
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
