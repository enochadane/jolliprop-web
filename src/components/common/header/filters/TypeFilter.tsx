/* eslint-disable no-unused-vars */
import React from 'react';
import Image from 'next/image';

import { MdKeyboardArrowDown } from 'react-icons/md';
import { dropdownItemType } from '@/types/listings';
import FilterDropdown from '@components/common/header/filters/FilterDropdown';

type TypeFilterProps = {
  dropdownRef: any;
  handleDropdownToggle: (dropdown: string) => void;
  openDropdown: string | null;
  selectedTypes: dropdownItemType[];
  handleTypeCheckboxChange: (item: dropdownItemType) => void;
  applyTypeFilters?: () => void;
  variant?: string | null;
};

const TypeFilter = ({
  dropdownRef,
  handleDropdownToggle,
  openDropdown,
  selectedTypes,
  handleTypeCheckboxChange,
  applyTypeFilters,
  variant,
}: TypeFilterProps) => {
  const selectedTypesText = selectedTypes.map((type) => type.text).join(', ');

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className={`flex items-center border rounded-full dropdown-button ${
          variant === 'bar'
            ? 'hidden xl-2xl:flex justify-around px-3 py-1 w-[160px]'
            : 'xl-2xl:hidden justify-between px-6 h-16 lg:h-14 w-full font-semibold'
        }`}
        onClick={() => handleDropdownToggle('type')}
      >
        <div className="flex items-center space-x-3">
          <div className="w-6">
            <Image
              src="/images/filters/house-icon.png"
              alt="House Icon"
              height={25}
              width={25}
              className=""
            />
          </div>

          <div className="flex flex-col items-start">
            <div className="text-xs text-gray-400">
              <p>Type</p>
            </div>
            <div className="flex text-sm font-bold text-gray-800 w-[80px]">
              <p className="truncate">{selectedTypesText || 'Any'}</p>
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
          dropdownRef={dropdownRef}
          applyTypeFilters={applyTypeFilters}
          type="type"
        />
      )}
    </div>
  );
};

export default TypeFilter;
