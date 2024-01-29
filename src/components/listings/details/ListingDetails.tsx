import React from 'react';
import Image from 'next/image';

import ImageDetails from './ImageDetails';
import PrimaryButton from '@/components/common/PrimaryButton';
import OverviewCard from './OverviewCard';
import FacilitiesCard from './FacilitiesCard';
import NeighborhoodCard from './NeighborhoodCard';
import PriceTaxHistoryCard from './PriceTaxHistoryCard';
import SimilarHouses from './SimilarHouses';
import { dummyListingData } from '@/utils/placeholder-data';
import ContactCard from './ContactCard';
import ListingInfo from './ListingInfo';

type Props = {};

const ListingDetails = (props: Props) => {
  return (
    <div className="lg:mx-10 space-y-5">
      <div className="flex items-center space-x-5">
        <Image
          src="/images/listing/details/left-arrow.png"
          alt="left arrow"
          width={32}
          height={32}
        />
        <p className="text-xl">Property Details</p>
      </div>
      <div className="flex space-x-2 text-lg">
        <p>Canada</p>
        <p>/</p>
        <p>Ontario</p>
        <p>/</p>
        <p>Toronto</p>
        <p>/</p>
        <p className="font-bold">4302-33 Lombard Street</p>
      </div>

      <ImageDetails />

      <div className="flex space-x-5">
        <div className="w-full lg-xl:w-2/3 space-y-5">
          <ListingInfo />

          <div className="space-y-5">
            <div className="">
              <div className="flex justify-around text-lg space-x-5">
                <h3 className="border-b-2 border-secondary w-1/4 text-center">
                  Overview
                </h3>
                <h3 className="w-1/4 text-center">Facilities</h3>
                <h3 className="w-1/4 text-center">Neighborhood</h3>
                <h3 className="w-1/4 text-center">Price and Tax history</h3>
              </div>
              <hr />
            </div>

            <div>
              <div>
                <h2 className="text-2xl font-semibold">Overview</h2>
                <div>
                  <OverviewCard />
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

      <SimilarHouses listings={dummyListingData} />
    </div>
  );
};

export default ListingDetails;
