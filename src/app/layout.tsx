import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://owaisism.in'),
  title: 'Owaisism — Software Engineer & Digital Product Studio',
  description: 'Personal website of Owais — full-stack engineering, product architecture, and independent digital design.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
