import React from 'react';

import ListingsList from '@/components/listings/ListingsList';
import { dummyListingData } from '@/utils/placeholder-data';

export default function Home() {
  return (
    <main className="flex flex-col min-h-[80vh] items-center justify-between py-10">
      <div className="w-full items-center justify-between font-mono text-sm lg:flex">
        <ListingsList listings={dummyListingData} />
      </div>
    </main>
  );
}
