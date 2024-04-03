/* eslint-disable no-unused-vars */
'use client';

import React, { useState } from 'react';
import { dropdownItemType } from '@/types/listings';

type DropdownProps = {
  dropdownList: { text: string; value: string | number }[];
  onSelect: (selectedItem: dropdownItemType) => void;
  dropdownRef: any;
  onCheckboxChange?: (type: dropdownItemType) => void;
  selectedTypes?: dropdownItemType[];
  applyTypeFilters?: Function;
  type?: string;
};

const FilterDropdown = ({
  dropdownList,
  onSelect,
  dropdownRef,
  onCheckboxChange,
  applyTypeFilters,
  selectedTypes,
  type,
}: DropdownProps) => {
  const [customBudget, setCustomBudget] = useState<number | string>('');

  const handleCustomBudgetChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCustomBudget(event.target.value);
  };

  const handleCustomBudgetSelect = () => {
    if (customBudget !== '') {
      onSelect({ text: `${customBudget}`, value: customBudget });
      setCustomBudget('');
    }
  };

  return (
    <div
      className="absolute bg-white border rounded-xl mt-2 z-10 w-[90%] lg:w-48 left-[10%] lg:left-0"
      ref={dropdownRef}
    >
      {type === 'budget' && (
        <div className="flex items-center justify-between border-b p-2">
          <input
            type="text"
            value={customBudget}
            onChange={handleCustomBudgetChange}
            className="px-2 py-1 border rounded-md w-24 text-sm outline-none"
            placeholder="ex: 600000"
          />
          <button
            onClick={handleCustomBudgetSelect}
            className="text-white font-semibold bg-black px-3 py-1 rounded-full text-sm ml-2"
          >
            Add
          </button>
        </div>
      )}
      <div
        className="overflow-y-auto max-h-60"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {dropdownList.map((item, index) => (
          <label
            key={index}
            className={`${
              index !== 0 ? 'border-t' : ''
            } flex items-center p-3 text-[16px] font-semibold text-gray-700 cursor-pointer`}
            onClick={() => {
              if (type === 'type' && index === 0) {
                onSelect(item);
              } else if (type !== 'type') {
                onSelect(item);
              }
            }}
          >
            {onCheckboxChange &&
              selectedTypes &&
              applyTypeFilters &&
              index !== 0 && (
                <input
                  type="checkbox"
                  checked={selectedTypes.some(
                    (selectedItem) => selectedItem.value === item.value
                  )}
                  onChange={() => onCheckboxChange(item)}
                  className="mr-2"
                />
              )}
            <p>{item.text}</p>
          </label>
        ))}
      </div>
    </div>
  );
};

export default FilterDropdown;
