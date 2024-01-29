import React from 'react';

import ListingItem from '../ListingItem';
import { IListingsListProps } from '@/types/listings';

const SimilarHouses = ({ listings }: IListingsListProps) => {
  return (
    <div className="pt-10 space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Similar House</h1>
        <p className="text-gray-600 text-lg">We found similar house for you</p>
      </div>
      <div className="w-full flex justify-start">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl-2xl:grid-cols-4 gap-x-4 gap-y-6">
          {listings?.map((listing) => (
            <ListingItem key={listing.uuid} listing={listing} liked={false} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SimilarHouses;
