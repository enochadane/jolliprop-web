'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import ImageDetails from './ImageDetails';
import OverviewCard from './OverviewCard';
import FacilitiesCard from './FacilitiesCard';
import NeighborhoodCard from './NeighborhoodCard';
import PriceTaxHistoryCard from './PriceTaxHistoryCard';
import SimilarHouses from './SimilarHouses';
import { dummyListings } from '../../../utils/placeholder-data';
import ContactCard from './ContactCard';
import ListingInfo from './ListingInfo';
import { IListing } from '@/types/listings';

type ListingDetailsProps = {
  listing?: IListing;
};

const ListingDetails = ({ listing }: ListingDetailsProps) => {
  const router = useRouter();

  return (
    <div className="lg:mx-10 space-y-5">
      <div className="flex items-center space-x-5">
        <button onClick={() => router.back()}>
          <Image
            src="/images/listing/details/left-arrow.png"
            alt="left arrow"
            width={32}
            height={32}
          />
        </button>
        <p className="text-xl">Property Details</p>
      </div>
      <div className="flex space-x-2 text-lg">
        <p>Canada</p>
        {listing?.county && (
          <div className="flex space-x-1">
            <p>{'>'}</p>
            <p>{listing.county}</p>
          </div>
        )}
        {listing?.area && (
          <div className="flex space-x-1">
            <p>{'>'}</p>
            <p>{listing.area}</p>
          </div>
        )}
        {listing?.address && (
          <div className="flex space-x-1">
            <p>{'>'}</p>
            <p className="font-bold">{listing.address}</p>
          </div>
        )}
      </div>

      <ImageDetails photos={listing?.photos} />

      <div className="flex space-x-5">
        <div className="w-full lg-xl:w-2/3 space-y-5">
          <ListingInfo
            listingInfo={{
              address: listing?.address,
              county: listing?.county,
              area: listing?.area,
              bedrooms: listing?.bedrooms,
              additionalBedrooms: listing?.additionalBedrooms,
              bathrooms: listing?.bathrooms,
              squareFeet: listing?.squareFeet,
              price: listing?.price,
              saleOrRent: listing?.saleOrRent,
            }}
          />

          <div className="space-y-5">
            <div className="">
              <div className="flex justify-around text-lg space-x-5">
                <h3 className="border-b-2 border-secondary w-1/4 text-center font-semibold">
                  Overview
                </h3>
                <h3 className="w-1/4 text-center text-gray-500">Facilities</h3>
                <h3 className="w-1/4 text-center text-gray-500">
                  Neighborhood
                </h3>
                <h3 className="w-1/4 text-center text-gray-500">
                  Price and Tax history
                </h3>
              </div>
              <hr />
            </div>

            <div>
              <div>
                <h2 className="text-2xl font-semibold">Overview</h2>
                <div>
                  <OverviewCard additionalText={listing?.additionalText} />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">Facilities</h2>
                <div>
                  <FacilitiesCard />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">Neighborhood</h2>
                <div>
                  <NeighborhoodCard />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  Price and Tax History
                </h2>
                <div>
                  <PriceTaxHistoryCard />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg-xl:flex justify-start w-1/3">
          <ContactCard />
        </div>
      </div>

      <SimilarHouses listings={dummyListings} />
    </div>
  );
};

export default ListingDetails;
