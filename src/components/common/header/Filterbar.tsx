'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MdKeyboardArrowDown } from 'react-icons/md';

import FilterDropdown from '@components/common/header/FilterDropdown';
import { formatBudget } from '@/utils/formatBudget';
import FilterOptions from '@components/common/header/FilterOptions';

const Filterbar = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef(null);

  const handleDropdownToggle = (dropdown: string) => {
    setOpenDropdown((prevDropdown) =>
      prevDropdown === dropdown ? null : dropdown
    );
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.dropdown-button')
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const [selectedType, setSelectedType] = useState('House');
  const [selectedBudget, setSelectedBudget] = useState('$250,000');
  const [selectedBeds, setSelectedBeds] = useState('5 Beds');
  const [selectedBaths, setSelectedBaths] = useState('2 Baths');

  const handleTypeSelect = (type: string) => {
    setSelectedType(type);
    setOpenDropdown(null);
  };

  const handleBudgetSelect = (budget: string) => {
    setSelectedBudget(budget);
    setOpenDropdown(null);
  };

  const handleBedsSelect = (beds: string) => {
    setSelectedBeds(beds);
    setOpenDropdown(null);
  };

  const handleBathsSelect = (baths: string) => {
    setSelectedBaths(baths);
    setOpenDropdown(null);
  };

  return (
    <div className="flex justify-end lg:justify-between space-x-4 2xl:space-x-8 items-center lg:w-full">
      <div className="hidden lg:flex space-x-4 2xl:space-x-8">
        <div className="relative" ref={dropdownRef}>
          <button
            className="hidden xl-2xl:flex justify-around items-center rounded-full border px-3 space-x-2 py-1 w-[160px] text-gray-600 hover:text-gray-800 focus:outline-none relative dropdown-button"
            onClick={() => handleDropdownToggle('type')}
          >
            <Image
              src="/images/filters/house-icon.png"
              alt="House Icon"
              height={25}
              width={25}
              className=""
            />

            <div className="flex flex-col items-start">
              <div className="text-xs text-gray-400">
                <p>Type</p>
              </div>
              <div className="flex text-sm font-bold text-gray-800 w-[80px] truncate">
                <p>{selectedType}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'type' && (
            <FilterDropdown
              dropdownList={['Detached', 'Semi', 'Townhouse', 'Condo']}
              onSelect={handleTypeSelect}
              dropdownRef={dropdownRef}
            />
          )}
        </div>
        <div className="relative" ref={dropdownRef}>
          <button
            className="flex justify-around items-center rounded-full border px-3 space-x-2 py-1 w-[135px] text-gray-600 hover:text-gray-800 focus:outline-none dropdown-button"
            onClick={() => handleDropdownToggle('budget')}
          >
            <Image
              src="/images/filters/price.png"
              alt="Budget Icon"
              height={25}
              width={25}
            />

            <div className="flex flex-col items-start">
              <div className="text-xs text-gray-400">
                <p>Budget</p>
              </div>
              <div className="flex text-sm font-bold text-gray-800 w-[60px] truncate">
                <p>{formatBudget(selectedBudget)}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'budget' && (
            <FilterDropdown
              dropdownList={[
                '$250,000',
                '$300,000',
                '$350,000',
                '$400,000',
                '$450,000',
              ]}
              onSelect={handleBudgetSelect}
              dropdownRef={dropdownRef}
            />
          )}
        </div>
        <div className="relative" ref={dropdownRef}>
          <button
            className="flex justify-around items-center rounded-full border px-3 space-x-2 py-1 w-[135px] text-gray-600 hover:text-gray-800 focus:outline-none dropdown-button"
            onClick={() => handleDropdownToggle('beds')}
          >
            <Image
              src="/images/filters/single-bed.png"
              alt="Bed Icon"
              height={25}
              width={25}
            />

            <div className="flex flex-col items-start">
              <div className="text-xs text-gray-400">
                <p>Beds</p>
              </div>
              <div className="flex text-sm font-bold text-gray-800 w-[60px] truncate">
                <p>{selectedBeds}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'beds' && (
            <FilterDropdown
              dropdownList={['1 Bed', '2 Beds', '3 Beds', '4 Beds', '5 Beds+']}
              onSelect={handleBedsSelect}
              dropdownRef={dropdownRef}
            />
          )}
        </div>
        <div className="relative" ref={dropdownRef}>
          <button
            className="flex justify-around items-center rounded-full border px-3 space-x-2 py-1 w-[135px] text-gray-600 hover:text-gray-800 focus:outline-none dropdown-button"
            onClick={() => handleDropdownToggle('baths')}
          >
            <Image
              src="/images/filters/bathroom, shower.png"
              alt="Shower Icon"
              height={25}
              width={25}
            />

            <div className="flex flex-col items-start">
              <div className="text-xs text-gray-400">
                <p>Baths</p>
              </div>
              <div className="flex text-sm font-bold text-gray-800 w-[60px] truncate">
                <p>{selectedBaths}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'baths' && (
            <FilterDropdown
              dropdownList={[
                '1 Bath',
                '2 Baths',
                '3 Baths',
                '4 Baths',
                '5 Baths+',
              ]}
              onSelect={handleBathsSelect}
              dropdownRef={dropdownRef}
            />
          )}
        </div>
      </div>
      <div className="flex w-7">
        <div className="lg:hidden relative flex items-center w-full">
          <button
            className="cursor-pointer dropdown-button"
            onClick={() => {
              handleDropdownToggle('filters');
            }}
          >
            {openDropdown === 'filters' ? (
              <Image
                src="/images/listing/close.png"
                alt="close-icon"
                width={32}
                height={32}
                className="w-full h-auto"
              />
            ) : (
              <Image
                src="/images/filters/Filters.png"
                alt="filter-icon"
                width={32}
                height={32}
                className="w-full h-auto"
              />
            )}
          </button>
          {openDropdown === 'filters' && (
            <FilterOptions dropdownRef={dropdownRef} />
          )}
        </div>
        <div className="hidden lg:flex relative w-full">
          <button
            className="h-full w-full items-center cursor-pointer dropdown-button"
            onClick={() => {
              handleDropdownToggle('filters');
            }}
          >
            <Image
              src="/images/filters/Filters.png"
              alt="filter-icon"
              width={32}
              height={32}
              className="w-full h-auto"
            />
          </button>
          {openDropdown === 'filters' && (
            <FilterOptions dropdownRef={dropdownRef} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Filterbar;
