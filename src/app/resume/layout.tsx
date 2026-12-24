import type { Metadata } from 'next';
import { Schibsted_Grotesk, Young_Serif } from 'next/font/google';
import './resume.css';

const youngSerif = Young_Serif({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-young-serif',
  display: 'swap',
});

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-schibsted',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Owais Ahmad Mir — Resume | Frontend Web & Canva Design',
  description:
    'Resume of Owais Ahmad Mir — Frontend Web Developer, Canva Designer, and AI-assisted Vibe Coder from Srinagar, Kashmir with live client projects.',
  alternates: {
    canonical: 'https://owaisism.in/resume',
  },
  openGraph: {
    title: 'Owais Ahmad Mir — Resume',
    description:
      'Frontend web development, Canva design, AI & vibe coding workflow, education, experience, and live client projects.',
    url: 'https://owaisism.in/resume',
    siteName: 'owaisism.in',
    locale: 'en_IN',
    type: 'profile',
  },
};

export default function ResumeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`rp-root ${youngSerif.variable} ${schibstedGrotesk.variable}`}
    >
      {children}
    </div>
  );
}
