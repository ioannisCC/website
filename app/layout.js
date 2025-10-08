// app/layout.js

import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'Ioannis Catargiu - AI Engineer & Educator',
  description: 'Portfolio showcasing the journey from Athens to Stockholm, exploring AI, robotics, and innovation.',
  keywords: ['AI Engineer', 'Robotics', 'Education', 'Portfolio', 'Stockholm', 'Athens'],
  authors: [{ name: 'Ioannis Catargiu' }],
  openGraph: {
    title: 'Ioannis Catargiu - AI Engineer & Educator',
    description: 'Portfolio showcasing the journey from Athens to Stockholm',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}