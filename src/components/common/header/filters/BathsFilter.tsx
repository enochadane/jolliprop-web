/* eslint-disable no-unused-vars */
import React from 'react';
import Image from 'next/image';

import { MdKeyboardArrowDown } from 'react-icons/md';
import { dropdownItemType } from '@/types/listings';
import FilterDropdown from '@components/common/header/filters/FilterDropdown';

type BathsFilterProps = {
  dropdownRef: any;
  handleDropdownToggle: (dropdown: string) => void;
  openDropdown: string | null;
  selectedBaths: dropdownItemType;
  handleBathsSelect: (baths: dropdownItemType) => void;
  variant?: string | null;
};

const BathsFilter = ({
  dropdownRef,
  handleDropdownToggle,
  openDropdown,
  selectedBaths,
  handleBathsSelect,
  variant,
}: BathsFilterProps) => {
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className={`flex items-center border rounded-full dropdown-button ${
          variant === 'bar'
            ? 'justify-around px-3 py-1 w-[135px]'
            : 'lg:hidden justify-between px-6 h-16 lg:h-14 w-full font-semibold'
        }`}
        onClick={() => handleDropdownToggle('baths')}
      >
        <div className="flex items-center space-x-3">
          <div className="w-6">
            <Image
              src="/images/filters/bathroom, shower.png"
              alt="Shower Icon"
              height={25}
              width={25}
            />
          </div>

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
  );
};

export default BathsFilter;
