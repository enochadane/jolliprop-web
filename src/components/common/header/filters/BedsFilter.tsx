/* eslint-disable no-unused-vars */
import React from 'react';
import Image from 'next/image';

import { MdKeyboardArrowDown } from 'react-icons/md';
import { dropdownItemType } from '@/types/listings';
import FilterDropdown from '@components/common/header/filters/FilterDropdown';

type BedsFilterProps = {
  dropdownRef: any;
  handleDropdownToggle: (dropdown: string) => void;
  openDropdown: string | null;
  selectedBeds: dropdownItemType;
  handleBedsSelect: (beds: dropdownItemType) => void;
  variant?: string | null;
};

const BedsFilter = ({
  dropdownRef,
  handleDropdownToggle,
  openDropdown,
  selectedBeds,
  handleBedsSelect,
  variant,
}: BedsFilterProps) => {
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className={`flex items-center border rounded-full dropdown-button ${
          variant === 'bar'
            ? 'justify-around px-3 py-1 w-[135px]'
            : 'lg:hidden justify-between px-6 h-16 lg:h-14 w-full font-semibold'
        }`}
        onClick={() => handleDropdownToggle('beds')}
      >
        <div className="flex items-center space-x-3">
          <div className="w-6">
            <Image
              src="/images/filters/single-bed.png"
              alt="Bed Icon"
              height={25}
              width={25}
            />
          </div>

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
  );
};

export default BedsFilter;
