import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'OltaMühendisi | Balıkçılık Malzemeleri',
  description: 'En kaliteli olta kamışları, makineler ve yemler en uygun fiyatlarla.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={inter.variable}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
