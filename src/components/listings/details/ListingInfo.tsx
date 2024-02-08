'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import { formatAddress } from '@/utils/formatAddress';
import { formatPrice } from '@/utils/formatBudget';

type ListingInfoProps = {
  listingInfo: {
    address?: string;
    county?: string;
    area?: string;
    bedrooms?: number;
    additionalBedrooms?: number;
    bathrooms?: number;
    squareFeet?: string;
    price?: number;
    saleOrRent?: string;
  };
};

const ListingInfo = ({ listingInfo }: ListingInfoProps) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [liked, setLiked] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center w-full">
        <div className="space-y-4">
          <div className="flex space-x-4">
            {listingInfo.saleOrRent === 'Sale' ? (
              <div className="flex space-x-2 items-center bg-sale-tag-bg py-1 px-2 rounded-md">
                <Image
                  src="/images/listing/$.png"
                  alt="shower icon"
                  width={16}
                  height={16}
                />
                <p className="text-secondary text-sm font-semibold">
                  For Sale
                </p>
              </div>
            ) : (
              <div className="flex space-x-2 items-center bg-rent-tag-bg py-1 px-2 rounded-md">
                <div className="flex space-x-1">
                  <div>
                    <Image
                      src="/images/listing/rent.png"
                      alt="rent icon"
                      width={20}
                      height={20}
                    />
                  </div>
                  <span className="text-rent-text text-sm font-semibold">
                    For Rent
                  </span>
                </div>
              </div>
            )}
            <div className="flex bg-open-house-bg px-2 py-1 space-x-1 rounded">
              <Image
                src="/images/listing/door.png"
                alt="door icon"
                width={20}
                height={20}
              />
              <p className="font-semibold text-sm text-secondary">Open House</p>
            </div>
          </div>

          <div>
            <p className="text-2xl font-semibold">{listingInfo.address}</p>
            <p className="text-lg">
              {formatAddress(
                listingInfo.address,
                listingInfo.area,
                listingInfo.county
              )}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-3xl font-bold hidden lg:flex">
            {formatPrice(listingInfo.price)}
          </p>
          {listingInfo.saleOrRent !== 'Sale' && listingInfo.price && (
            <span className="text-xl font-medium hidden lg:flex">
              /mo
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-start space-x-5">
            <div className="flex space-x-2">
              <Image
                src="/images/listing/bed.png"
                alt="bed icon"
                width={20}
                height={20}
              />
              <span className="font-medium text-[16px]">
                {`${listingInfo.bedrooms} ${
                  listingInfo.additionalBedrooms
                    ? `+ ${listingInfo.additionalBedrooms} `
                    : ''
                }`}
                Bed
              </span>
            </div>
            <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
            <div className="flex space-x-2">
              <Image
                src="/images/listing/shower.png"
                alt="shower icon"
                width={20}
                height={20}
              />
              <span className="font-medium text-[16px]">
                {listingInfo.bathrooms} Bath
              </span>
            </div>
          </div>

          {listingInfo.squareFeet && (
            <div className="flex items-center space-x-2">
              <Image
                src="/images/listing/details/resize-square-black.png"
                alt="shower icon"
                width={20}
                height={20}
              />
              <span className="text-[16px]">
                {listingInfo.squareFeet}
                <sup>2</sup>
              </span>
            </div>
          )}
        </div>

        <div className="flex lg:flex-col justify-between items-end space-y-1">
          <p className="hidden lg:flex text-gray-500">Posted 2 hours ago</p>

          <div className="flex flex-col">
            <p className="text-3xl font-bold lg:hidden">
              {formatPrice(listingInfo.price)}
            </p>
            {listingInfo.saleOrRent !== 'Sale' && listingInfo.price && (
              <span className="text-sm font-medium lg:hidden">
                /mo
              </span>
            )}
          </div>

          <div className="flex space-x-2">
            <div className="relative" ref={dropdownRef}>
              <button
                className="flex items-center space-x-2 border px-5 py-2 rounded-full"
                onClick={() => setOpenDropdown(!openDropdown)}
              >
                <Image
                  src="/images/listing/details/share.png"
                  alt="shower icon"
                  width={24}
                  height={24}
                />
                <p className="text-lg hidden lg-xl:flex">Share</p>
              </button>
              {openDropdown && (
                <div className="flex z-10 origin-top-right absolute right-0 mt-2 container border rounded-md shadow-xl bg-white w-56">
                  <div className="w-full">
                    <div
                      className="flex space-x-2 p-4 cursor-pointer"
                      onClick={() => setOpenDropdown(false)}
                    >
                      <Image
                        src="/images/listing/details/copy.png"
                        alt="copy icon"
                        width={24}
                        height={24}
                      />
                      <p className="text-base font-medium">Copy Link</p>
                    </div>
                    <div className="flex space-x-2 p-4 border-t cursor-pointer">
                      <Image
                        src="/images/listing/details/email.png"
                        alt="email icon"
                        width={24}
                        height={24}
                      />
                      <p className="text-base font-medium">Share on Email</p>
                    </div>
                    <div className="flex space-x-2 p-4 border-t cursor-pointer">
                      <Image
                        src="/images/listing/details/twitter.png"
                        alt="twitter icon"
                        width={24}
                        height={24}
                      />
                      <p className="text-base font-medium">Share on Twitter</p>
                    </div>
                    <div className="flex space-x-2 p-4 border-t cursor-pointer">
                      <Image
                        src="/images/listing/details/facebook.png"
                        alt="facebook icon"
                        width={24}
                        height={24}
                      />
                      <p className="text-base font-medium">Share on Facebook</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <button
              className="hidden lg-xl:flex items-center space-x-2 border px-5 py-2 rounded-full"
              onClick={() => setLiked(!liked)}
            >
              {liked ? (
                <Image
                  src="/images/listing/favorite-red.png"
                  alt="favorite red icon"
                  width={24}
                  height={24}
                />
              ) : (
                <Image
                  src="/images/listing/details/favorite-red-outline.png"
                  alt="favorite red outline icon"
                  width={24}
                  height={24}
                />
              )}
              <p className="text-lg">Add to Favorites</p>
            </button>
            <button
              className="flex items-center space-x-2 border px-5 py-2 rounded-full lg-xl:hidden"
              onClick={() => setLiked(!liked)}
            >
              {liked ? (
                <Image
                  src="/images/listing/favorite-red.png"
                  alt="favorite red icon"
                  width={24}
                  height={24}
                />
              ) : (
                <Image
                  src="/images/listing/details/favorite-outline.png"
                  alt="favorite outline icon"
                  width={24}
                  height={24}
                />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingInfo;
