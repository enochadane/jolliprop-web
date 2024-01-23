import React from 'react';

import ListingsList from '@/components/listings/ListingsList';
import { dummyListingData } from '@/utils/placeholder-data';

export default function Home() {
  return (
    <main className="flex flex-col min-h-[80vh] items-center justify-between p-10 lg:p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <ListingsList listings={dummyListingData} />
      </div>
    </main>
  );
}
