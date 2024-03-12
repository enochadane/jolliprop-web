import React from 'react';
import ListingItem from '@components/listings/ListingItem';
import { useListingsContext } from '@/context/ListingsContext';

const ListingsList = () => {
  const { listings } = useListingsContext();

  return (
    <div className="w-full flex justify-center px-5 md:px-10 xl:px-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl-2xl:grid-cols-4 gap-x-4 gap-y-6 w-full">
        {listings?.map((listing) => (
          <ListingItem key={listing.uuid} listing={listing} liked={false} userIsLoggedIn={false} />
        ))}
      </div>
    </div>
  );
};

export default ListingsList;
