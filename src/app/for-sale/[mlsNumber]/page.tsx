'use client';

import React, { useEffect, useState } from 'react';
import ListingDetails from '@/components/listings/details/ListingDetails';
import { IListing } from '@/types/listings';
import { mapListingData } from '@/utils/mapListingData';

type ListingDetailsPageProps = {
  params: {
    mlsNumber: string;
  };
};

const ListingDetailsPage = ({ params }: ListingDetailsPageProps) => {
  const mlsNumber = params.mlsNumber;
  const [listing, setListing] = useState<IListing>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/listing/${mlsNumber}`);
        const data = await response.json();

        setListing(mapListingData(data.listing));
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [mlsNumber]);

  return (
    <div className="flex flex-col py-20 px-10 xl:px-16 mt-10">
      <ListingDetails listing={listing} />
    </div>
  );
};

export default ListingDetailsPage;
