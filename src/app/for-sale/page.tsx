'use client';

import React, { useEffect, useState } from 'react';

import ListingsList from '@/components/listings/ListingsList';
import { mapListingData } from '@/utils/mapListingData';
import { IListing } from '@/types/listings';

const PropertiesPage = () => {
  const [listings, setListings] = useState<IListing[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/search?city=Toronto&limit=50');
        const data = await response.json();

        setListings(mapListings(data.listings));
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, []);

  const mapListings = (listings: any[]) => {
    return listings?.map((listing) => mapListingData(listing));
  };

  return (
    <div className="flex flex-col min-h-[80vh] items-center justify-between py-10">
      <div className="w-full items-center justify-between text-sm lg:flex">
        <ListingsList listings={listings} />
      </div>
    </div>
  );
};

export default PropertiesPage;
