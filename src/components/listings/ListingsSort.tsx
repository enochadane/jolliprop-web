'use client';

import React, { useState } from 'react';
import Image from 'next/image';

type Option = {
  text: string;
  value: string;
};

type ListingsSortProps = {
  options: Option[];
  onSort?: Function;
};

const ListingsSort = ({ options, onSort }: ListingsSortProps) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Recommendation');

  const handleOptionClick = (option: Option) => {
    setSelectedOption(option.text);
    setOpenDropdown(false);

    if (onSort) {
      onSort(option);
    }
  };

  return (
    <div className="flex items-center">
      <p className="mr-4 text-lg">Sort by</p>
      <div className="relative inline-block text-left">
        <button
          type="button"
          className="inline-flex justify-center items-center space-x-2 w-48 rounded-md shadow-sm px-3 py-2 focus:outline-none border"
          id="options-menu"
          aria-haspopup="true"
          aria-expanded="true"
          onClick={() => setOpenDropdown(!openDropdown)}
        >
          <div>
            <Image
              src="/images/icons/sort.png"
              alt="sort icon"
              width={20}
              height={20}
            />
          </div>
          <p className="text-base w-5/6 truncate">{selectedOption}</p>
        </button>

        {openDropdown && (
          <div
            className="flex z-10 origin-top-right absolute right-0 mt-2 container border rounded-md shadow-xl bg-white w-56"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="options-menu"
          >
            <div className="py-1 flex flex-col items-start" role="none">
              {options.map((option, index) => (
                <p
                  key={option.value}
                  className={`text-base hover:cursor-pointer w-56 py-3 px-4 ${
                    index !== 0 ? 'border-t' : ''
                  }`}
                  role="menuitem"
                  onClick={() => handleOptionClick(option)}
                >
                  {option.text}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListingsSort;
