import React from 'react';
import Image from 'next/image';

type OverviewCardProps = {
  additionalText?: string;
};

const OverviewCard = ({ additionalText }: OverviewCardProps) => {
  return (
    <div className="py-5">
      <div className="grid grid-cols-2 gap-5 lg:flex lg:space-x-5">
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/built_year.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Years Built</p>
            <p className="text-xl font-medium">23 January 2018</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/house.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Home type</p>
            <p className="text-xl font-medium">Single Family</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/car.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Garage</p>
            <p className="text-xl font-medium">Single Garage</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 lg:w-1/4">
          <div className="mb-3">
            <Image
              src="/images/listing/details/pet.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Pets Friendly</p>
            <p className="text-xl font-medium">Yes</p>
          </div>
        </div>
      </div>
      <div className="space-y-5 py-5">
        <p>
          {additionalText}
        </p>
      </div>
    </div>
  );
};

export default OverviewCard;
