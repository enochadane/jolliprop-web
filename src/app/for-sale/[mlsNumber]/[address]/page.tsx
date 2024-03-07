'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import ListingDetails from '@/components/listings/details/ListingDetails';
import { IListing } from '@/types/listings';
import { mapListingData } from '@/utils/mapListingData';
import { constructUrl } from '@/utils/constructSeoUrl';

type ListingDetailsPageProps = {
  params: {
    mlsNumber: string;
  };
};

const ListingDetailsPage = ({ params }: ListingDetailsPageProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mlsNumber = params.mlsNumber;
  const [listing, setListing] = useState<IListing>();

  const isImageListView = searchParams.has('view', 'imagelist');

  useEffect(() => {
    if (listing) {
      const seoUrl = constructUrl({
        address: listing?.address,
        city: listing?.municipality,
        county: listing?.county,
        mlsNumber: listing?.mlsNumber,
      });
      if (isImageListView) {
        router.push(`${seoUrl}?view=imagelist`);
      } else {
        router.push(seoUrl);
      }
    }
  }, [isImageListView, listing, router]);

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

export default ListingDetailsPage;
