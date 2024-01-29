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

type Props = {};

const ListingDetails = (props: Props) => {
  return (
    <div className="mx-10 space-y-5">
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
        <div className="w-2/3 space-y-5">
          <div className="flex justify-between items-center w-full">
            <div className="space-y-4">
              <div className="flex space-x-4">
                <div className="flex space-x-2 items-center bg-blue-100 py-1 px-2 rounded-md">
                  <Image
                    src="/images/listing/$.png"
                    alt="shower icon"
                    width={16}
                    height={16}
                  />
                  <p className="text-secondary tracking-tighter font-semibold">
                    For Sale
                  </p>
                </div>
                <div className="flex bg-blue-100 px-2 py-1.5 space-x-1 rounded">
                  <Image
                    src="/images/listing/door.png"
                    alt="door icon"
                    width={20}
                    height={20}
                  />
                  <p className="font-semibold text-sm text-secondary">
                    Open House
                  </p>
                </div>
              </div>

              <div>
                <p className="text-2xl font-semibold">4302-33 Lombard Street</p>
                <p className="text-lg">4302-33 Lombard Street, Toronto, ON</p>
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold">$688,000</p>
            </div>
          </div>

          <div className="flex justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-start space-x-5">
                <div className="flex space-x-2">
                  <Image
                    src="/images/listing/bed.png"
                    alt="bed icon"
                    width={20}
                    height={20}
                  />
                  <span className="font-medium text-[16px]">3+1 Bed</span>
                </div>
                <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
                <div className="flex space-x-2">
                  <Image
                    src="/images/listing/shower.png"
                    alt="shower icon"
                    width={20}
                    height={20}
                  />
                  <span className="font-medium text-[16px]">2 Bath</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Image
                  src="/images/listing/details/resize-square-black.png"
                  alt="shower icon"
                  width={20}
                  height={20}
                />
                <span className="text-[16px]">
                  1100-1500ft<sup>2</sup>
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-4">
              <p>Posted 2 hours ago</p>
              <div className="flex space-x-2">
                <button className="flex items-center space-x-2 border px-5 py-2 rounded-full">
                  <Image
                    src="/images/listing/details/share.png"
                    alt="shower icon"
                    width={24}
                    height={24}
                  />
                  <p className="text-lg">Share</p>
                </button>
                <button className="flex items-center space-x-2 border px-5 py-2 rounded-full">
                  <Image
                    src="/images/listing/details/favorite-red-outline.png"
                    alt="shower icon"
                    width={24}
                    height={24}
                  />
                  <p className="text-lg">Add to Favorites</p>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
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
        <div className="flex justify-start w-1/3">
          <div className="w-2/3 bg-white px-5 py-5 shadow-lg border rounded-xl h-[480px]">
            <div>
              <p className="text-lg font-semibold">More about this property</p>
              <p className="text-sm text-gray-500">
                Do you want to have a schedule tour or want to know more about
                this property
              </p>
            </div>
            <div className="space-y-4 py-5">
              <div className="flex items-center justify-start space-x-2 rounded-full bg-input-bg px-4 py-2 focus:outline-none">
                <Image
                  src="/images/icons/profile.png"
                  alt="shower icon"
                  width={20}
                  height={20}
                />
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="bg-transparent focus:outline-none w-48 md:w-64"
                />
              </div>
              <div className="flex items-center justify-start space-x-2 rounded-full bg-input-bg px-4 py-2 focus:outline-none">
                <Image
                  src="/images/listing/email.png"
                  alt="shower icon"
                  width={20}
                  height={20}
                />
                <input
                  type="text"
                  placeholder="Enter email address"
                  className="bg-transparent focus:outline-none w-48 md:w-64"
                />
              </div>
              <div className="flex items-center justify-start space-x-2 rounded-full bg-input-bg px-4 py-2 focus:outline-none">
                <Image
                  src="/images/listing/details/phone.png"
                  alt="shower icon"
                  width={20}
                  height={20}
                />
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="bg-transparent focus:outline-none w-48 md:w-64"
                />
              </div>

              <div className="flex items-start justify-start space-x-2 rounded-2xl bg-input-bg px-4 py-2 h-28 focus:outline-none">
                <textarea
                  defaultValue="I would like more information regarding a property at 4302-33 Lombard Street, Toronto, ON"
                  className="bg-transparent focus:outline-none w-full h-24"
                />
              </div>
            </div>
            <div className="">
              <PrimaryButton
                label="Send Request"
                onClick={() => {}}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <SimilarHouses listings={dummyListingData} />
    </div>
  );
};

export default ListingDetails;
