import Link from 'next/link';
import React from 'react';

const popularSearch = [
  'Ontario Real Estate',
  'Toronto Houses',
  'Toronto Townhouses',
  'Toronto Condos',
  'Toronto Houses for Rent',
  'Toronto Townhouses for Rent',
  'Toronto Appartement for Rent',
  'Toronto Studio Apartments for Rent',
  'Toronto 1 Bedroom Apartments for Rent',
  'Toronto 2 Bedroom Apartments for Rent',
];

const popularCities = [
  'Ottawa, CA',
  'Edmonton, Alberta',
  'Victoria, British Columbia',
  'Winnipeg, Manitoba',
  'Fredericton, New Brunswick',
  'Halifax, Nova Scotia',
  'Toronto, Ontario',
  'Quebec City, Quebec',
  'Iqaluit, Nunavut',
  'Whitehorse, Yukon',
];

const nearbyCities = [
  'Markham Real Estate',
  'Vaughan Real Estate',
  'Richmond Hill Real Estate',
  'Mississauga Real Estate',
  'Whitchurch-Stouffville Real Estate',
  'Pickering Real Estate',
  'Oakville Real Estate',
  'Aurora Real Estate',
  'King Real Estate',
  'Brampton Real Estate',
];

const PopularSearchList = () => {
  return (
    <div className="mx-16">
      <div className="py-10">
        <hr />
      </div>
      <div className="flex flex-col space-y-10 lg:space-y-0 lg:flex-row justify-evenly py-10">
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-5">
            Popular Search
          </h3>
          <ul className='list-none'>
            {popularSearch.map((searchText: string) => (
              <li key={searchText} className="py-1">
                <Link href="#">{searchText}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-5">
            Popular Cities
          </h3>
          <ul className='list-none'>
            {popularCities.map((city: string) => (
              <li key={city} className="py-1">
                <Link href="#">{city}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-5">
            Nearby Cities
          </h3>
          <ul className='list-none'>
            {nearbyCities.map((city: string) => (
              <li key={city} className="py-1">
                <Link href="#">{city}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PopularSearchList;
