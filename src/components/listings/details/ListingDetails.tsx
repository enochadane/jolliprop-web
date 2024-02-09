'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import ImageDetails from '@components/listings/details/ImageDetails';
import OverviewCard from '@components/listings/details/OverviewCard';
import FacilitiesCard from '@components/listings/details/FacilitiesCard';
import NeighborhoodCard from '@components/listings/details/NeighborhoodCard';
import PriceTaxHistoryCard from '@components/listings/details/PriceTaxHistoryCard';
import SimilarHouses from '@components/listings/details/SimilarHouses';
import ContactCard from '@components/listings/details/ContactCard';
import ListingInfo from '@components/listings/details/ListingInfo';
import { IListing } from '@/types/listings';
import { dummyListings } from '../../../utils/placeholder-data';

type ListingDetailsProps = {
  listing?: IListing;
};

const ListingDetails = ({ listing }: ListingDetailsProps) => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center space-y-5">
      <div className="space-y-5 w-[90%] xl-2xl:w-3/4">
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
          {listing?.county && (
            <div className="flex space-x-1">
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
          <div className="w-full lg-xl:w-[70%] space-y-5">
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
              <div
                className="overflow-x-auto"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <div className="flex justify-around w-[768px] md:w-auto text-lg space-x-5">
                  <h3 className="border-b-2 border-secondary w-1/4 text-center font-semibold">
                    Overview
                  </h3>
                  <h3 className="w-1/4 text-center text-gray-500">
                    Facilities
                  </h3>
                  <h3 className="w-1/4 text-center text-gray-500">
                    Neighborhood
                  </h3>
                  <h3 className="w-1/4 text-center text-gray-500">
                    Price and Tax history
                  </h3>
                </div>
                <hr className="w-[768px] md:w-auto" />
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
          <div className="hidden lg-xl:flex justify-start w-[30%]">
            <ContactCard />
          </div>
        </div>
      </div>
      <div className='flex justify-center px-10 xl:px-16'>
        <SimilarHouses listings={dummyListings} />
      </div>
    </div>
  );
};

export default ListingDetails;
