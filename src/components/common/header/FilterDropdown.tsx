'use client';

import React, { useState } from 'react';

type DropdownProps = {
  dropdownList: { text: string; value: string | number }[];
  // eslint-disable-next-line no-unused-vars
  onSelect: (selectedItem: { text: string; value: string | number }) => void;
  dropdownRef: any;
  type?: string;
};

const FilterDropdown = ({
  dropdownList,
  onSelect,
  dropdownRef,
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
      className="absolute bg-white border rounded-xl overflow-y-auto max-h-60 w-48 mt-2 z-10"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      ref={dropdownRef}
    >
      {dropdownList.map((item, index) => (
        <p
          key={index}
          onClick={() => onSelect(item)}
          className={`${
            index !== 0 ? 'border-t' : ''
          } p-3 text-[16px] font-semibold text-gray-700 cursor-pointer`}
        >
          {item.text}
        </p>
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
            className="px-3 py-1 bg-primary text-white rounded-md text-sm ml-2"
          >
            Add
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
