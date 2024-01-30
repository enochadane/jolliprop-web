import React from 'react';
import { HiMiniMagnifyingGlass } from 'react-icons/hi2';

type SearchbarProps = {
  searchText: string;
};

const Searchbar = ({ searchText }: SearchbarProps) => {
  return (
    <div className="flex items-center justify-evenly space-x-4">
      <div className="flex items-center justify-start space-x-2 rounded-full border bg-input-bg px-2 py-2 focus:outline-none">
        <HiMiniMagnifyingGlass className="pl-2 h-7 w-7" />
        <input
          type="text"
          placeholder="City, Neighborhood, ZIP"
          defaultValue={searchText}
          className="bg-transparent focus:outline-none w-48 md:w-64"
        />
      </div>
    </div>
  );
};

export default Searchbar;
