import type { Metadata } from 'next';
import {
  Kaushan_Script,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';

const kaushanScript = Kaushan_Script({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Dr. Moses Mutua Musangi, MBS | Educationist, Researcher, Author & Leader',
    template: '%s | Dr. Moses Mutua Musangi, MBS',
  },
  description:
    'Official personal brand website of Dr. Moses Mutua Musangi, MBS — Dean of Curriculum and Digital Literacy at Kasarani Group of Schools International, Nairobi.',
  openGraph: {
    title: 'Dr. Moses Mutua Musangi, MBS | Educationist, Researcher, Author & Leader',
    description:
      'Kenyan educationist, researcher, author, and Dean of Curriculum at Kasarani Group of Schools International, Nairobi.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Moses Mutua Musangi, MBS',
    description:
      'Dean of Curriculum and Digital Literacy, Kasarani Group of Schools International, Nairobi.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${kaushanScript.variable} ${playfairDisplay.variable} ${plusJakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-neutral-900 antialiased"
      >
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
      </body>
    </html>
  );
}
