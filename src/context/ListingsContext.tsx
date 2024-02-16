'use client';

import React, { useState, useEffect, createContext, useContext } from 'react';

import { IListing, IListingsContextProps } from '@/types/listings';
import { mapListingData } from '@/utils/mapListingData';

export const ListingsContext = createContext<IListingsContextProps>({
  listings: [] as IListing[],
  loading: true,
  searchQuery: '',
  setSearchQuery: () => {},
  setLoading: () => {},
  setListings: () => {},
});

export const ListingsContextWrapper = (props: any) => {
  const [listings, setListings] = useState<IListing[]>([]);
  const [searchQuery, setSearchQuery] = useState('Toronto');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const requestBody = {
          city: { eq: searchQuery },
          limit: 52,
        };

        const response = await fetch('/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
        });

        const data = await response.json();

        setListings(mapListings(data.listings));
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [searchQuery]);

  const mapListings = (listings: any[]) => {
    return listings?.map((listing) => mapListingData(listing));
  };

  return (
    <ListingsContext.Provider
      value={{
        listings,
        setListings,
        searchQuery,
        setSearchQuery,
        loading,
        setLoading,
      }}
    >
      {props.children}
    </ListingsContext.Provider>
  );
};

export const useListingsContext = () => {
  return useContext(ListingsContext);
};
