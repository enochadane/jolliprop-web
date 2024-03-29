'use client';

import React from 'react';
import './globals.css';
import { Inter } from 'next/font/google';
import { usePathname } from 'next/navigation';

import Header from '@/components/common/header/Header';
import Footer from '@/components/common/footer/Footer';
import { ListingsContextWrapper } from '@/context/ListingsContext';
import { AuthContextWrapper } from '@/context/AuthContext';
import { FiltersContextWrapper } from '@/context/FiltersContext';

const inter = Inter({ subsets: ['latin'] });

// export const metadata = {
//   title: 'Jolliprop',
//   description: 'Sale and Rental Listings in Canada',
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isRealtorsProPage = pathname.includes('/realtors/pro');

  return (
    <html lang="en">
      <body
        className={`pb-10 ${isRealtorsProPage ? 'overflow-hidden' : ''}  ${
          inter.className
        }`}
      >
        <ListingsContextWrapper>
          <AuthContextWrapper>
            <FiltersContextWrapper>
              <Header />
            </FiltersContextWrapper>
            {children}
          </AuthContextWrapper>
          <Footer />
        </ListingsContextWrapper>
      </body>
    </html>
  );
}
