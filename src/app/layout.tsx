import React from 'react';
import './globals.css';
import { Inter } from 'next/font/google';

import Header from '@/components/common/header/Header';
import Footer from '@/components/common/footer/Footer';
import { ListingsContextWrapper } from '@/context/ListingsContext';
import { AuthPopupContextWrapper } from '@/context/AuthPopupContext';
import { FiltersContextWrapper } from '@/context/FiltersContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Jolliprop',
  description: 'Sale and Rental Listings in Canada',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`pb-10 ${inter.className}`}>
        <ListingsContextWrapper>
          <AuthPopupContextWrapper>
            <FiltersContextWrapper>
              <Header loggedInUser={false} />
            </FiltersContextWrapper>
            {children}
          </AuthPopupContextWrapper>
          <Footer />
        </ListingsContextWrapper>
      </body>
    </html>
  );
}
