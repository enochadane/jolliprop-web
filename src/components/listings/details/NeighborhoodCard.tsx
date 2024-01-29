import React from 'react';
import Image from 'next/image';

type Props = {};

const NeighborhoodCard = (props: Props) => {
  return (
    <div className='py-5'>
      <div className="flex space-x-5">
        <div className="border rounded-lg p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/headphone.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Noice Level</p>
            <p className="text-xl font-medium">Low</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 w-1/3">
          <div className="mb-3">
            <Image
              src="/images/listing/details/shoe.png"
              alt="built year icon"
              width={24}
              height={24}
            />
          </div>
          <div>
            <p className="text-lg text-gray-600">Sidewalks</p>
            <p className="text-xl font-medium">Good</p>
          </div>
        </div>
        <div className="border rounded-lg p-4 w-1/3">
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
    </div>
  );
};

export default NeighborhoodCard;
