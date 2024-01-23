import Image from 'next/image';
import React from 'react';
import { MdKeyboardArrowDown } from 'react-icons/md';

type FilterObject = {
  iconSrc: string;
  iconAlt: string;
  label: string;
  value: string;
};

type FilterbarProps = {
  filterOptions: FilterObject[];
};

const Filterbar = ({ filterOptions }: FilterbarProps) => {
  return (
    <div className="hidden lg:flex space-x-4">
      {filterOptions.map((option, index) => (
        <button
          key={index}
          className={`${
            index === 0 && `hidden xl:flex`
          } flex items-center rounded-full border px-3 space-x-2 py-1 text-gray-600 hover:text-gray-800 focus:outline-none`}
        >
          <Image
            src={option.iconSrc}
            alt={option.iconAlt}
            className=""
            height={25}
            width={25}
          />

          <div className="flex flex-col items-start">
            <div className="text-xs text-gray-400">{option.label}</div>
            <div className="text-sm font-semibold text-gray-700">
              {option.value}
            </div>
          </div>
          <div>
            <MdKeyboardArrowDown className="text-primary" />
          </div>
        </button>
      ))}
    </div>
  );
};

export default Filterbar;
