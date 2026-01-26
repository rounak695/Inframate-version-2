import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import { AuthProvider } from '@/context/AuthContext';
import '../styles/index.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['800'],
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Inframate',
  description: 'Campus Infrastructure Management System',
  icons: {
    icon: [
      { url: '/inframate-shield-logo.png', type: 'image/png' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Finframate4173back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.14" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" />
      </body>
    </html>
  );
}
