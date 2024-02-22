import React from 'react';

type DropdownProps = {
  dropdownList: { text: string; value: string | number }[];
  onSelect: (selectedItem: { text: string; value: string | number }) => void;
  dropdownRef: any;
};

const FilterDropdown = ({
  dropdownList,
  onSelect,
  dropdownRef,
}: DropdownProps) => {
  return (
    <div
      className="absolute bg-white border rounded-xl w-48 mt-2 z-10"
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
    </div>
  );
};

export default FilterDropdown;
