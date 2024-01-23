import React from 'react';

type DropdownProps = {
  dropdownList: string[];
  onSelect: (selectedItem: string) => void;
};

const FilterDropdown = ({ dropdownList, onSelect }: DropdownProps) => {
  return (
    <div className="absolute bg-white border rounded-xl w-48 mt-2 z-10">
      {dropdownList.map((item, index) => (
        <p
          key={index}
          onClick={() => onSelect(item)}
          className={`${
            index !== 0 ? 'border-t' : ''
          } p-3 text-[16px] font-semibold text-gray-700 cursor-pointer`}
        >
          {item}
        </p>
      ))}
    </div>
  );
};

export default FilterDropdown;
