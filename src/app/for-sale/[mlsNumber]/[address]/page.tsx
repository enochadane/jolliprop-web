'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import ListingDetails from '@/components/listings/details/ListingDetails';
import { IListing } from '@/types/listings';
import { mapListingData, mapListings } from '@/utils/mapListingData';
import { constructUrl } from '@/utils/constructSeoUrl';

type ListingDetailsPageProps = {
  params: {
    mlsNumber: string;
  };
};

const ListingDetailsPage = ({ params }: ListingDetailsPageProps) => {
  const router = useRouter();
  const mlsNumber = params.mlsNumber;
  const [listing, setListing] = useState<IListing>();

  useEffect(() => {
    if (listing) {
      const seoUrl = constructUrl({
        address: listing?.address,
        city: listing?.municipality,
        county: listing?.county,
        mlsNumber: listing?.mlsNumber,
      });
      router.push(seoUrl);
    }
  }, [listing, router]);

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
    <div className="flex flex-col py-20 mt-10">
      <ListingDetails listing={listing} />
    </div>
  );
};

export async function generateStaticParams() {
  const response = await fetch('/api/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();
  const listings = mapListings(data.listings);

  return listings.map((listing) => ({
    mlsNumber: listing.mlsNumber,
    address: `${listing.municipality}-${listing.county}-${listing.address}`,
  }));
}

export default ListingDetailsPage;
