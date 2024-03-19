'use client';

import React, { useState } from 'react';
import { HiMiniMagnifyingGlass } from 'react-icons/hi2';
import { useRouter } from 'next/navigation';

import { useListingsContext } from '@/context/ListingsContext';
import { constructSearchQuery } from '@/utils/constructSearchQuery';

const Searchbar = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');
  const { searchQuery, setSearchQuery } = useListingsContext();

  const handleSearchTextChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const handleListingsSearch = () => {
    setSearchQuery({
      city: searchText,
    });
  };

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      handleListingsSearch();
      router.push('/for-sale');
    }
  };

  return (
    <div className="flex items-center justify-start w-full">
      <div className="flex items-center justify-start space-x-2 rounded-full border w-full bg-misty-gray px-2 py-2 focus:outline-none">
        <HiMiniMagnifyingGlass className="pl-2 h-7 w-7" />
        <input
          type="text"
          placeholder="City, Neighborhood, ZIP"
          className="bg-transparent focus:outline-none w-full"
          defaultValue={constructSearchQuery(searchQuery)}
          onKeyDown={handleKeyDown}
          onChange={handleSearchTextChange}
        />
      </div>
    </div>
  );
};

export default Searchbar;
