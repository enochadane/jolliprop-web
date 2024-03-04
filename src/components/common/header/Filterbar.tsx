'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { useRouter } from 'next/navigation';

import FilterDropdown from '@components/common/header/FilterDropdown';
import FilterOptions from '@components/common/header/FilterOptions';

import { formatBudget } from '@/utils/formatBudget';
import { useListingsContext } from '@/context/ListingsContext';
import { dropdownItemType } from '@/types/listings';

const Filterbar = () => {
  const router = useRouter();
  const dropdownRef = useRef(null);
  const { filters, setFilters } = useListingsContext();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selectedTypes, setSelectedTypes] = useState<dropdownItemType[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<dropdownItemType>({
    text: 'Any',
    value: 10000000000,
  });
  const [selectedBeds, setSelectedBeds] = useState<dropdownItemType>({
    text: 'Any',
    value: 0,
  });
  const [selectedBaths, setSelectedBaths] = useState<dropdownItemType>({
    text: 'Any',
    value: 0,
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !(dropdownRef.current as any).contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.dropdown-button') &&
        !(event.target as HTMLElement).closest('.filter-dropdown-container')
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDropdownToggle = (dropdown: string | null) => {
    setOpenDropdown((prevDropdown) =>
      prevDropdown === dropdown ? null : dropdown
    );
  };

  const handleTypeCheckboxChange = (item: dropdownItemType) => {
    if (item.text === 'Any') {
      setSelectedTypes([]);
      setOpenDropdown(null);
    } else {
      if (
        selectedTypes.some(
          (selectedItem) => selectedItem.value === item.value
        ) &&
        item.text !== 'Any'
      ) {
        const updatedSelectedTypes = selectedTypes.filter((selectedItem) => {
          return selectedItem.value !== item.value;
        });
        setSelectedTypes(updatedSelectedTypes);
      } else {
        setSelectedTypes([...selectedTypes, item]);
      }
    }

    applyTypeFilters();
  };

  const applyTypeFilters = () => {
    if (selectedTypes.length > 0) {
      setFilters({
        ...filters,
        type_own1_out: { set: selectedTypes.map((type) => type.value) },
      });
    } else {
      setFilters({
        ...filters,
        type_own1_out: {},
      });
    }
  };

  const handleBudgetSelect = (budget: dropdownItemType) => {
    setSelectedBudget(budget);
    setFilters({ ...filters, page: 0, lp_dol: { max: budget.value } });
    setOpenDropdown(null);
    router.push('/for-sale');
  };

  const handleBedsSelect = (beds: dropdownItemType) => {
    setSelectedBeds(beds);
    setFilters({ ...filters, page: 0, br: { min: beds.value } });
    setOpenDropdown(null);
    router.push('/for-sale');
  };

  const handleBathsSelect = (baths: dropdownItemType) => {
    setSelectedBaths(baths);
    setFilters({ ...filters, page: 0, bath_tot: { min: baths.value } });
    setOpenDropdown(null);
    router.push('/for-sale');
  };

  const closeFilters = () => {
    handleDropdownToggle(null);
  };

  return (
    <div className="flex justify-end lg:justify-between space-x-4 items-center lg:w-full">
      <div className="hidden lg:flex space-x-4">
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
                <p>{formatBudget(selectedBudget.text)}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'budget' && (
            <FilterDropdown
              dropdownList={[
                { text: 'Any', value: 0 },
                { text: '$450,000', value: 450000 },
                { text: '$500,000', value: 500000 },
                { text: '$550,000', value: 550000 },
                { text: '$600,000', value: 600000 },
                { text: '$650,000', value: 650000 },
              ]}
              onSelect={handleBudgetSelect}
              dropdownRef={dropdownRef}
              type="budget"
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
                <p>{selectedBeds.text}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'beds' && (
            <FilterDropdown
              dropdownList={[
                { text: 'Any', value: 0 },
                { text: '1 Bed+', value: 1 },
                { text: '2 Beds+', value: 2 },
                { text: '3 Beds+', value: 3 },
                { text: '4 Beds+', value: 4 },
                { text: '5 Beds+', value: 5 },
              ]}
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
                <p>{selectedBaths.text}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'baths' && (
            <FilterDropdown
              dropdownList={[
                { text: 'Any', value: 0 },
                { text: '1 Bath+', value: 1 },
                { text: '2 Baths+', value: 2 },
                { text: '3 Baths+', value: 3 },
                { text: '4 Baths+', value: 4 },
                { text: '5 Baths+', value: 5 },
              ]}
              onSelect={handleBathsSelect}
              dropdownRef={dropdownRef}
            />
          )}
        </div>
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
                <p>{selectedTypes[0] ? selectedTypes[0].text : 'Any'}</p>
              </div>
            </div>
            <div>
              <MdKeyboardArrowDown className="text-primary" />
            </div>
          </button>
          {openDropdown === 'type' && (
            <FilterDropdown
              dropdownList={[
                { text: 'Any', value: '' },
                { text: 'Detached', value: 'Detached' },
                { text: 'Semi', value: 'Semi-Detached' },
                { text: 'Townhouse', value: 'Condo Townhouse' },
                { text: 'Condo', value: 'Condo Apt' },
              ]}
              onSelect={handleTypeCheckboxChange}
              onCheckboxChange={handleTypeCheckboxChange}
              selectedTypes={selectedTypes}
              dropdownRef={dropdownRef}
              applyTypeFilters={applyTypeFilters}
              type="type"
            />
          )}
        </div>
      </div>
      <div className="flex w-7">
        <div className="lg:hidden relative flex items-center w-full filter-dropdown-container">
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
            <FilterOptions
              dropdownRef={dropdownRef}
              closeFilters={closeFilters}
            />
          )}
        </div>
        <div className="hidden lg:flex relative w-full filter-dropdown-container">
          <button
            className="cursor-pointer dropdown-button"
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
            <FilterOptions
              dropdownRef={dropdownRef}
              closeFilters={closeFilters}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Filterbar;
