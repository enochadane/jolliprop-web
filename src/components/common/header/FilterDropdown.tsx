'use client';

import React, { useState } from 'react';
import PrimaryButton from '@components/common/PrimaryButton';

type dropdownItemType = {
  text: string;
  value: string | number;
};

type DropdownProps = {
  dropdownList: { text: string; value: string | number }[];
  onSelect: (selectedItem: { text: string; value: string | number }) => void;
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

  // const applyTypeFilters = () => {
  //   console.log(selectedTypes, 'selected types');
  //   // setFilters({ ...filters, types: selectedTypes });
  // };

  return (
    <div
      className="absolute bg-white border rounded-xl overflow-y-auto max-h-60 w-48 mt-2 z-10"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      ref={dropdownRef}
    >
      {dropdownList.map((item, index) => (
        <label
          key={index}
          className={`${
            index !== 0 ? 'border-t' : ''
          } flex p-3 text-[16px] font-semibold text-gray-700 cursor-pointer`}
          onClick={() => {
            if (type !== 'type') {
              onSelect(item);
            }
          }}
        >
          {onCheckboxChange && selectedTypes && index !== 0 && (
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
      {type === 'budget' && (
        <div className="flex items-center justify-between border-t p-2">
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
      {type === 'type' && (
        <div className="flex items-center justify-center border-t p-2">
          {selectedTypes && applyTypeFilters && (
            <div>
              <PrimaryButton
                label={`Apply(${selectedTypes?.length - 1})`}
                onClick={() => applyTypeFilters()}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
