'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

import { MdKeyboardArrowDown } from 'react-icons/md';
import { useRouter } from 'next/navigation';

import PrimaryButton from '@components/common/PrimaryButton';
import { formatBudget } from '@/utils/formatBudget';
import { dropdownItemType } from '@/types/listings';
import { useListingsContext } from '@/context/ListingsContext';
import FilterDropdown from '@/components/common/header/FilterDropdown';

type DropdownProps = {
  dropdownRef: any;
  closeFilters: () => void;
};

const FilterOptions = ({ dropdownRef, closeFilters }: DropdownProps) => {
  const router = useRouter();
  const { filters, setFilters } = useListingsContext();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<number>(0);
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
        !(event.target as HTMLElement).closest('.dropdown-button')
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleDropdownToggle = (dropdown: string) => {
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

    setSelectedFilters((prevCount) => {
      return item.text === 'Any' ? prevCount : prevCount + 1;
    });
  };

  const handleBudgetSelect = (budget: dropdownItemType) => {
    setSelectedBudget(budget);
    setOpenDropdown(null);
    setSelectedFilters((prevCount) =>
      budget.text === 'Any'
        ? prevCount > 0
          ? prevCount - 1
          : prevCount
        : prevCount + 1
    );
  };

  const handleBedsSelect = (beds: dropdownItemType) => {
    setSelectedBeds(beds);
    setOpenDropdown(null);
    setSelectedFilters((prevCount) =>
      beds.text === 'Any'
        ? prevCount > 0
          ? prevCount - 1
          : prevCount
        : prevCount + 1
    );
  };

  const handleBathsSelect = (baths: dropdownItemType) => {
    setSelectedBaths(baths);
    setOpenDropdown(null);
    setSelectedFilters((prevCount) =>
      baths.text === 'Any'
        ? prevCount > 0
          ? prevCount - 1
          : prevCount
        : prevCount + 1
    );
  };

  const handleApplyFilters = () => {
    const newFilters: any = {
      ...filters,
      page: 0,
    };

    if (selectedTypes.length > 0) {
      newFilters.type_own1_out = {
        set: selectedTypes.map((type) => type.value),
      };
    }

    if (selectedBudget.value !== 10000000000) {
      newFilters.lp_dol = { max: selectedBudget.value };
    }

    if (selectedBeds.value !== 0) {
      newFilters.br = { min: selectedBeds.value };
    }

    if (selectedBaths.value !== 0) {
      newFilters.bath_tot = { min: selectedBaths.value };
    }

    closeFilters();
    setFilters(newFilters);
    router.push('/for-sale');
  };

  return (
    <div
      className="fixed lg:absolute bg-white border rounded-xl w-full lg:w-72 px-2 mt-14 lg:mt-8 z-10 right-0 left-0 bottom-0 top-7 lg:left-auto lg:bottom-auto lg:top-auto space-y-3 py-6 lg:py-0"
      ref={dropdownRef}
    >
      <div>
        <p className="lg:hidden text-2xl font-bold">Filters</p>
      </div>
      <div className="flex border rounded-lg h-10">
        <button className="flex justify-center items-center bg-filter-dropdown-bg border-r w-1/3">
          <p className="text-sm font-semibold text-primary">All Type</p>
        </button>
        <button className="flex justify-center items-center border-r w-1/3">
          <p className="text-sm text-gray-600">For Sale</p>
        </button>
        <button className="flex justify-center items-center w-1/3">
          <p className="text-sm text-gray-600">For Rent</p>
        </button>
      </div>

      <div className="relative">
        <button
          className="lg:hidden flex justify-between items-center px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full dropdown-button"
          onClick={() => handleDropdownToggle('budget')}
        >
          <div className="flex items-center space-x-3">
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
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </button>
        {openDropdown === 'budget' && (
          <FilterDropdown
            dropdownList={[
              { text: 'Any', value: 10000000000 },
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

      <div className="relative">
        <button
          className="lg:hidden flex justify-between items-center px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full dropdown-button"
          onClick={() => handleDropdownToggle('beds')}
        >
          <div className="flex items-center space-x-3">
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

      <div className="relative">
        <button
          className="lg:hidden flex justify-between items-center px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full dropdown-button"
          onClick={() => handleDropdownToggle('baths')}
        >
          <div className="flex items-center space-x-3">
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

      <div className="relative">
        <button
          className="xl-2xl:hidden flex justify-between items-center px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full dropdown-button"
          onClick={() => handleDropdownToggle('type')}
        >
          <div className="flex items-center space-x-3">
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
            applyTypeFilters={handleApplyFilters}
            dropdownRef={dropdownRef}
            type="type"
          />
        )}
      </div>

      <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/listing/resize-square-blue.png"
                alt="filter-icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">
                Square Feet
              </p>
              <span className="text-base lg:text-sm font-semibold">
                1000+ ft<sup>2</sup>
              </span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/listing/photos.png"
                alt="filter-icon"
                width={24}
                height={24}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-sm lg:text-[12px] text-gray-500">
                House Photos
              </p>
              <span className="text-base lg:text-sm font-semibold">
                +10 Photos
              </span>
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </div>
      </button>

      <button className="px-6 h-16 lg:h-14 font-semibold w-full cursor-pointer border rounded-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center space-x-3">
            <div>
              <Image
                src="/images/listing/door-dark-blue.png"
                alt="filter-icon"
                width={20}
                height={20}
                className="w-full h-auto"
              />
            </div>
            <div className="flex flex-col items-start">
              <p className="text-base lg:text-sm font-semibold">Open Houses</p>
            </div>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="ml-2 form-checkbox h-4 w-4 text-primary border-gray-300 rounded"
            />
          </div>
        </div>
      </button>
      <div className="flex py-4 justify-center w-full">
        <PrimaryButton
          label={`Apply Filters (${selectedFilters})`}
          onClick={handleApplyFilters}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default FilterOptions;
