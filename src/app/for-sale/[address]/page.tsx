import React from 'react';
import ListingDetails from '@/components/listings/details/ListingDetails';

type Props = {};

const ListingDetail = (props: Props) => {
  return (
    <div className="flex flex-col p-5 lg:p-20">
      <ListingDetails />
    </div>
  );
};

export default ListingDetail;
