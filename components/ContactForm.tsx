'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SITE_PROFILE } from '@/lib/site-data';

interface SubmittedResult {
  id: string;
  whatsappHandoffUrl: string;
  senderName: string;
}

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedResult | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 3) {
      setError('Please enter a subject.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Could not send message. Please try again.');
        return;
      }

      setSubmitted({
        id: data.id,
        whatsappHandoffUrl:
          data.whatsappHandoffUrl || SITE_PROFILE.whatsappUrl,
        senderName: name.trim(),
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setError('Network error while submitting your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="w-12 h-12 rounded-2xl bg-[#FFF3ED] text-[#F15A24] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#0F172A]">
            Thank You, {submitted.senderName}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Your inquiry has been saved and received. For immediate follow-up, you can also send your message directly to Dr. Mutua on WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={submitted.whatsappHandoffUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] text-white text-sm font-bold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex items-center px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#F15A24] text-[#0F172A] text-sm font-bold transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6"
    >
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[#0F172A]">
          Send a Direct Message
        </h2>
        <p className="text-sm text-slate-600">
          Complete the form below for speaking invitations, curriculum consulting, teacher mentorship, or media inquiries.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-[#FFF3ED] border border-[#F15A24] text-[#9A3412] text-sm font-medium"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#F15A24]" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-sm font-bold text-[#0F172A]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#0F172A] placeholder:text-slate-400 focus:border-[#F15A24] transition-colors text-sm sm:text-base"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-sm font-bold text-[#0F172A]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#0F172A] placeholder:text-slate-400 focus:border-[#F15A24] transition-colors text-sm sm:text-base"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block text-sm font-bold text-[#0F172A]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Speaking invitation, mentorship, curriculum advisory..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#0F172A] placeholder:text-slate-400 focus:border-[#F15A24] transition-colors text-sm sm:text-base"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-sm font-bold text-[#0F172A]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#0F172A] placeholder:text-slate-400 focus:border-[#F15A24] transition-colors text-sm sm:text-base resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F15A24] hover:bg-[#D94816] disabled:opacity-60 text-white text-sm font-bold transition-colors shadow-sm cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          {submitting ? 'Sending...' : 'Send Message'}
        </button>

        <a
          href={SITE_PROFILE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#F15A24] text-[#0F172A] text-sm font-bold transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#F15A24]" aria-hidden="true" />
          Message on WhatsApp
        </a>
      </div>
    </form>
  );
}
