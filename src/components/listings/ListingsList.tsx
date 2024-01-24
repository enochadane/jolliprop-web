import { IListingsListProps } from '@/types/listings';
import React from 'react';
import ListingItem from './ListingItem';

const ListingsList = ({ listings }: IListingsListProps) => {
  return (
    <div className="w-full flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl-2xl:grid-cols-4 gap-x-4 gap-y-6">
        {listings?.map((listing) => (
          <ListingItem key={listing.uuid} listing={listing} liked={false} />
        ))}
      </div>
    </div>
  );
};

export default ListingsList;
