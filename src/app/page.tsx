'use client';

import React from 'react';
import ListingsPageComponent from '@components/listings/ListingsPageComponent';
import Banner from '@/components/listings/Banner';
import { ListingsContextWrapper } from '@/context/ListingsContext';

export default function Home() {
  return (
    <main className="flex flex-col h-auto items-center justify-between mt-[89px]">
      <div className="flex flex-col w-full justify-between text-sm lg:flex">
        <Banner />
        <ListingsContextWrapper>
          <ListingsPageComponent />
        </ListingsContextWrapper>
      </div>
    </main>
  );
}
