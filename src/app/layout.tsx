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
  const excludeListingContext = pathname === '/home-value-calculator';

  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <AuthContextWrapper>
          <FiltersContextWrapper>
            {excludeListingContext ? (
              <Header />
            ) : (
              <ListingsContextWrapper>
                <Header />
              </ListingsContextWrapper>
            )}
          </FiltersContextWrapper>
          {children}
        </AuthContextWrapper>
        {!isRealtorsProPage && <Footer />}
      </body>
    </html>
  );
}
