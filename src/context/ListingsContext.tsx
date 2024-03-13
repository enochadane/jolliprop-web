'use client';

import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useMemo,
} from 'react';

import {
  IListing,
  IListingsContextProps,
  IPaginationData,
} from '@/types/listings';
import { mapListingData } from '@/utils/mapListingData';

export const ListingsContext = createContext<IListingsContextProps>({
  listings: [] as IListing[],
  loading: true,
  searchQuery: '',
  filters: {
    page: 0,
  },
  setFilters: () => {},
  setSearchQuery: () => {},
  setLoading: () => {},
  setListings: () => {},
  paginationData: {
    currentPage: 0,
    itemsPerPage: 0,
    totalItems: 0,
  },
  setPaginationData: () => {},
});

export const ListingsContextWrapper = (props: any) => {
  const [listings, setListings] = useState<IListing[]>([]);
  const [filters, setFilters] = useState({
    page: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState<boolean>(true);
  const [paginationData, setPaginationData] = useState<IPaginationData>({
    currentPage: 1,
    itemsPerPage: 0,
    totalItems: 0,
  });

  const sharedState: IListingsContextProps = useMemo(
    () => ({
      listings,
      setListings,
      searchQuery,
      setSearchQuery,
      filters,
      setFilters,
      loading,
      setLoading,
      paginationData,
      setPaginationData,
    }),
    [filters, listings, loading, paginationData, searchQuery]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const requestBody = {
          city: { eq: searchQuery },
          limit: paginationData.itemsPerPage,
          ...filters,
        };

        const response = await fetch('/api/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
          next: {
            revalidate: 5,
          },
        });

        const data = await response.json();

        setListings(mapListings(data.listings));
        setPaginationData({
          currentPage: 1,
          itemsPerPage: 24,
          totalItems: data.numResults,
        });
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, [filters, paginationData.itemsPerPage, searchQuery]);

  const mapListings = (listings: any[]) => {
    return listings?.map((listing) => mapListingData(listing));
  };

  return (
    <ListingsContext.Provider value={sharedState}>
      {props.children}
    </ListingsContext.Provider>
  );
};

export const useListingsContext = () => {
  return useContext(ListingsContext);
};
