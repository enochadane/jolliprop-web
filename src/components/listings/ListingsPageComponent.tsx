import React from 'react';

import ListingsList from '@components/listings/ListingsList';
import ListingsSort from '@components/listings/ListingsSort';
import Pagination from '@components/common/Pagination';
import { useListingsContext } from '@/context/ListingsContext';
import Footbar from '@components/common/footer/Footbar';

const ListingsPageComponent = () => {
  const { searchQuery, paginationData } = useListingsContext();

  const constructSearchQuery = () => {
    if (searchQuery.city) {
      return searchQuery.city;
    } else if (searchQuery.county) {
      return searchQuery.county;
    } else if (searchQuery.area) {
      return searchQuery.area;
    } else if (searchQuery.municipality) {
      return searchQuery.municipality;
    } else if (searchQuery.address) {
      return searchQuery.address;
    } else {
      return '';
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-row justify-between px-5 md:px-10 xl:px-16 mt-8 w-full">
        <div className="space-y-2">
          <h2 className="text-3xl lg:text-[40px] font-bold">
            <span className="capitalize">{constructSearchQuery()}</span> Homes
            for Sale
          </h2>
          <p className="text-gray-500 text-base lg:text-lg">
            We found {paginationData.totalItems} Homes{' '}
            {constructSearchQuery() && (
              <span>
                in <span className="capitalize">{constructSearchQuery()}</span>
              </span>
            )}{' '}
            for you
          </p>
        </div>
        <div className="hidden lg:flex space-x-2">
          <ListingsSort
            options={[
              { text: 'Recommendation', value: 'recommendation' },
              { text: 'Newest to Oldest', value: 'newestToOldest' },
              { text: 'Oldest to Newest', value: 'oldestToNewest' },
              {
                text: 'Lowest to Highest Prices',
                value: 'lowestToHighestPrices',
              },
              {
                text: 'Highest to Lowest Prices',
                value: 'highestToLowestPrices',
              },
            ]}
          />

          {/* <div className="flex items-center">
            <button className="flex justify-center items-center space-x-2 px-3 py-2 border rounded-md">
              <div>
                <Image
                  src="/images/icons/map.png"
                  alt="sort icon"
                  width={20}
                  height={20}
                />
              </div>
              <p className="text-base">Map View</p>
            </button>
          </div> */}
        </div>
      </div>
      <div className="mt-8">
        <ListingsList />
      </div>
      <div className="">
        <Pagination />
      </div>
      <div>
        <Footbar loggedInUser={false} />
      </div>
    </div>
  );
};

export default ListingsPageComponent;
