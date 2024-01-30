import React from 'react';
import Image from 'next/image';

import { IListingItemProps } from '@/types/listings';

const ListingItem = ({ listing, liked }: IListingItemProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden w-[312px] h-[467px] mr-2">
      <div className="relative">
        <div
          className={`${
            listing.liked ? 'bg-favorite-bg' : 'bg-black opacity-20'
          } absolute top-2.5 right-2.5 w-10 h-10 rounded-full`}
        ></div>
        {liked ? (
          <div className="absolute top-4 right-4">
            <Image
              src="/images/listing/favorite-red.png"
              alt="door icon"
              width={32}
              height={32}
              className="w-full h-auto"
            />
          </div>
        ) : (
          <div className="absolute top-4 right-4">
            <Image
              src="/images/listing/favorite.png"
              alt="door icon"
              width={32}
              height={32}
              className="w-full h-auto"
            />
          </div>
        )}
        {listing.openHouse && (
          <div className="flex absolute top-4 left-4 bg-white px-2 py-1.5 space-x-1 rounded">
            <Image
              src="/images/listing/door.png"
              alt="door icon"
              width={20}
              height={20}
            />
            <p className="font-semibold text-sm text-secondary">Open House</p>
          </div>
        )}
        <div
          className={`absolute font-semibold text-sm top-4 text-gray-500 bg-white px-2 py-1.5 rounded ${
            listing.openHouse ? 'left-36' : 'left-4'
          }`}
        >
          2 hrs ago
        </div>
        <Image
          src="https://complego.com/jolli/images/listing-01.jpg"
          alt="Listing Image"
          width={35}
          height={35}
          className="h-[260px] w-[312px]"
        />
        <div className="flex justify-center absolute bottom-2 w-full">
          <div className="bg-black bg-opacity-30 px-3 py-1 rounded-full">
            <p className="font-semibold text-white opacity-100">
              <span>1</span>
              <span className="mx-1">of</span>
              <span>24</span>
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-5">
        <div className="space-y-2">
          <p className="text-3xl font-extrabold">$1,499,000</p>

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
        </div>

        <div className="border-gray-200">
          <p className="text-[16px]">4302-33 Lombard Street, Toronto, ON</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex space-x-2 items-center bg-blue-100 py-1 px-2 rounded-md">
            <Image
              src="/images/listing/$.png"
              alt="shower icon"
              width={16}
              height={16}
            />
            <span className="text-secondary tracking-tighter font-semibold">
              {listing.tag === 'forSale' ? 'For Sale' : 'For Rent'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Image
              src="/images/listing/resize-square.png"
              alt="shower icon"
              width={20}
              height={20}
            />
            <span className="text-gray-500 text-[16px]">
              1100-1500ft<sup>2</sup>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingItem;
