import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';

interface InquiryPayload {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const memoryFallbackStore: InquiryPayload[] = [];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const subject =
      typeof body?.subject === 'string' ? body.subject.trim() : '';
    const message =
      typeof body?.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (subject.length < 3 || subject.length > 180) {
      return NextResponse.json(
        { error: 'Please provide a brief subject for your inquiry.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        { error: 'Please write a message of at least 10 characters.' },
        { status: 400 }
      );
    }

    const inquiry: InquiryPayload = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      const dataDir = path.join(process.cwd(), 'data');
      const filePath = path.join(dataDir, 'inquiries.json');
      await fs.mkdir(dataDir, { recursive: true });
      let existing: InquiryPayload[] = [];
      try {
        const raw = await fs.readFile(filePath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      } catch {
        existing = [];
      }
      existing.push(inquiry);
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
    } catch {
      memoryFallbackStore.push(inquiry);
    }

    const whatsappText = encodeURIComponent(
      `Hello Dr. Mutua, my name is ${name} (${email}). Subject: ${subject}. ${message}`
    );

    return NextResponse.json(
      {
        ok: true,
        id: inquiry.id,
        receivedAt: inquiry.createdAt,
        whatsappHandoffUrl: `https://wa.me/NMMutua?text=${whatsappText}`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to process your inquiry right now. Please try again.' },
      { status: 500 }
    );
  }
}
