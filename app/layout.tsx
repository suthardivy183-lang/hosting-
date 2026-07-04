import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SHIV CLASSES | Quality Home Tuition for Classes 1–12',
  description:
    'SHIV CLASSES offers expert home tuition for all subjects from Class 1 to 12. Personal attention, result-oriented teaching, and affordable fees. Enroll today.',
  keywords: [
    'home tuition',
    'tuition classes',
    'Class 1 to 12 tuition',
    'board exam preparation',
    'SHIV CLASSES',
  ],
  openGraph: {
    title: 'SHIV CLASSES | Quality Home Tuition for Classes 1–12',
    description:
      'Expert home tuition for all subjects, Class 1–12. Personal attention, small batches, result-oriented teaching.',
    type: 'website',
    siteName: 'SHIV CLASSES',
  },
  twitter: {
    card: 'summary',
    title: 'SHIV CLASSES | Quality Home Tuition for Classes 1–12',
    description: 'Expert home tuition for all subjects, Class 1–12.',
  },
};

export const viewport: Viewport = {
  themeColor: '#1d4ed8',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
