'use client';

import React from 'react';
import Image from 'next/image';

import { MdKeyboardArrowDown } from 'react-icons/md';
import PrimaryButton from '../PrimaryButton';

type DropdownProps = {
  dropdownRef: any;
};

const FilterOptions = ({ dropdownRef }: DropdownProps) => {
  return (
    <div
      className="fixed lg:absolute bg-white border rounded-xl w-full lg:w-72 px-2 mt-14 lg:mt-8 z-10 right-0 left-0 bottom-0 top-7 lg:left-auto lg:bottom-auto lg:top-auto space-y-3 py-6 lg:py-0"
      ref={dropdownRef}
    >
      <div>
        <p className="lg:hidden text-2xl font-bold">Filters</p>
      </div>
      <div className="flex border rounded-lg h-10">
        <button className="flex justify-center items-center bg-filter-dropdown-bg border-r w-1/3">
          <p className="text-sm font-semibold text-primary">All Type</p>
        </button>
        <button className="flex justify-center items-center border-r w-1/3">
          <p className="text-sm text-gray-600">For Sale</p>
        </button>
        <button className="flex justify-center items-center w-1/3">
          <p className="text-sm text-gray-600">For Rent</p>
        </button>
      </div>

      <button className="xl-2xl:hidden px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/filters/house-icon.png"
                alt="house icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">Type</p>
              <span className="text-base lg:text-sm font-semibold">House</span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="lg:hidden px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/filters/price.png"
                alt="budget icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">Budget</p>
              <span className="text-base lg:text-sm font-semibold">$250k</span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="lg:hidden px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/filters/single-bed.png"
                alt="bed icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">Beds</p>
              <span className="text-base lg:text-sm font-semibold">5 Beds</span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="lg:hidden px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/filters/bathroom, shower.png"
                alt="bath icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">Baths</p>
              <span className="text-base lg:text-sm font-semibold">
                2 Baths
              </span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/listing/resize-square-blue.png"
                alt="filter-icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">
                Square Feet
              </p>
              <span className="text-base lg:text-sm font-semibold">
                1000+ ft<sup>2</sup>
              </span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/listing/photos.png"
                alt="filter-icon"
                width={24}
                height={24}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">
                House Photos
              </p>
              <span className="text-base lg:text-sm font-semibold">
                +10 Photos
              </span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/listing/door-dark-blue.png"
                alt="filter-icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-base lg:text-sm font-semibold">Open Houses</p>
            </div>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="ml-2 form-checkbox h-4 w-4 text-primary border-gray-300 rounded"
            />
          </div>
        </div>
      </button>
      <div className="flex py-4 justify-center w-full">
        <PrimaryButton
          label="Apply Filters (2)"
          onClick={() => {}}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default FilterOptions;
