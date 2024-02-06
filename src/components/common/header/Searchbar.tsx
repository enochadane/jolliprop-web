'use client';

import { useListingsContext } from '@/context/ListingsContext';
import React, { useState } from 'react';
import { HiMiniMagnifyingGlass } from 'react-icons/hi2';

const Searchbar = () => {
  const [searchText, setSearchText] = useState('');
  const { setSearchQuery } = useListingsContext();

  const handleSearchTextChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const handleListingsSearch = () => {
    setSearchQuery(searchText);
  };

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      handleListingsSearch();
    }
  };

  return (
    <div className="flex items-center justify-evenly space-x-4">
      <div className="flex items-center justify-start space-x-2 rounded-full border bg-input-bg px-2 py-2 focus:outline-none">
        <HiMiniMagnifyingGlass className="pl-2 h-7 w-7" />
        <input
          type="text"
          placeholder="City, Neighborhood, ZIP"
          defaultValue={searchText}
          className="bg-transparent focus:outline-none w-44 sm:w-48 md:w-64 lg:w-48 xl-2xl:w-64"
          onKeyDown={handleKeyDown}
          onChange={handleSearchTextChange}
        />
      </div>
    </div>
  );
};

export default Searchbar;
