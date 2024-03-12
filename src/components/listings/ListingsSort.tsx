'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import { useListingsContext } from '@/context/ListingsContext';

type Option = {
  text: string;
  value: string;
};

type ListingsSortProps = {
  options: Option[];
};

const ListingsSort = ({ options }: ListingsSortProps) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Recommendation');
  const dropdownRef = useRef(null);
  const { filters, setFilters } = useListingsContext();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleOptionClick = (option: Option) => {
    setSelectedOption(option.text);
    setOpenDropdown(false);

    if (option.value === 'lowestToHighestPrices') {
      setFilters({ ...filters, sort: 'lp_dol', sortDir: 'asc' });
    } else if (option.value === 'highestToLowestPrices') {
      setFilters({ ...filters, sort: 'lp_dol', sortDir: 'desc' });
    } else if (option.value === 'newestToOldest') {
      setFilters({ ...filters, sort: 'timestamp_sql', sortDir: 'desc' });
    } else if (option.value === 'oldestToNewest') {
      setFilters({ ...filters, sort: 'timestamp_sql', sortDir: 'asc' });
    } else {
      setFilters({ ...filters, sort: '', sortDir: '' });
    }
  };

  return (
    <div className="flex items-center">
      <p className="mr-4 text-lg">Sort by</p>
      <div className="relative inline-block text-left" ref={dropdownRef}>
        <button
          type="button"
          className="flex justify-start items-center space-x-2 w-48 border rounded-md shadow-sm px-3 py-2 focus:outline-none"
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
          <p className="text-base truncate">{selectedOption}</p>
        </button>

        {openDropdown && (
          <div
            className="flex z-20 origin-top-right absolute right-0 mt-2 container border rounded-md shadow-xl bg-white w-56"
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
