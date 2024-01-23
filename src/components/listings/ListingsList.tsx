import { IListingsListProps } from '@/types/listings';
import React from 'react';
import ListingItem from './ListingItem';

const ListingsList = ({ listings }: IListingsListProps) => {
  return (
    <div className="flex flex-col w-full md:flex-row flex-wrap justify-evenly items-center">
      {listings?.map((listing) => (
        <ListingItem key={listing.uuid} listing={listing} liked={false} />
      ))}
    </div>
  );
};

export default ListingsList;
