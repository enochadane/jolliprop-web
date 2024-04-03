/* eslint-disable no-unused-vars */
import React from 'react';
import Image from 'next/image';

import { MdKeyboardArrowDown } from 'react-icons/md';
import { formatBudget } from '@/utils/formatBudget';
import { dropdownItemType } from '@/types/listings';
import FilterDropdown from '@components/common/header/filters/FilterDropdown';

type BudgetFilterProps = {
  dropdownRef: any;
  handleDropdownToggle: (dropdown: string) => void;
  openDropdown: string | null;
  selectedBudget: dropdownItemType;
  handleBudgetSelect: (budget: dropdownItemType) => void;
  variant?: string | null;
};

const BudgetFilter = ({
  dropdownRef,
  handleDropdownToggle,
  openDropdown,
  selectedBudget,
  handleBudgetSelect,
  variant,
}: BudgetFilterProps) => {
  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className={`flex items-center border rounded-full dropdown-button ${
          variant === 'bar'
            ? 'justify-around px-3 py-1 w-[135px]'
            : 'lg:hidden justify-between px-6 h-16 lg:h-14 w-full font-semibold'
        }`}
        onClick={() => handleDropdownToggle('budget')}
      >
        <div className="flex items-center space-x-3">
          <div className="w-6">
            <Image
              src="/images/filters/price.png"
              alt="Budget Icon"
              height={25}
              width={24}
              className="w-full h-auto"
            />
          </div>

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
  );
};

export default BudgetFilter;
