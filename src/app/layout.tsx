import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { personalInfo } from '@/data/personal';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${personalInfo.name} — Software Developer & Systems Engineer`,
  description:
    'Portfolio of Divyansh Mishra — B.Tech at IIIT Bhagalpur. Software Developer focused on Distributed Systems, Backend Engineering, Full-Stack Development, and AI.',
  keywords: [
    'Divyansh Mishra',
    'IIIT Bhagalpur',
    'Software Developer',
    'Distributed Systems',
    'Backend Engineering',
    'Full-Stack Developer',
    'ResQMesh',
    'TRADE',
    'SatQuery AI',
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.github }],
  openGraph: {
    title: `${personalInfo.name} — Software Developer`,
    description: personalInfo.heroSupporting,
    type: 'website',
    locale: 'en_IN',
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-obsidian font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
