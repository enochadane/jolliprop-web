import React from 'react';
import Searchbar from '@/components/common/Searchbar';
import Image from 'next/image';
import Filterbar from './Filterbar';

const filterOptions = [
  {
    iconSrc: '/images/filters/house-icon.png',
    iconAlt: 'House Icon',
    label: 'Type',
    value: 'House',
  },
  {
    iconSrc: '/images/filters/price.png',
    iconAlt: 'Budget Icon',
    label: 'Budget',
    value: '$1.4M',
  },
  {
    iconSrc: '/images/filters/single-bed.png',
    iconAlt: 'Apartment Icon',
    label: 'Beds',
    value: '5 Beds',
  },
  {
    iconSrc: '/images/filters/bathroom, shower.png',
    iconAlt: 'Apartment Icon',
    label: 'Baths',
    value: '2 Baths',
  },
];

const Header = () => {
  return (
    <header className="flex justify-around items-center border-b py-5">
      <div>
        <Image
          src="/images/logo_with_name.png"
          alt="Jolliprop Logo"
          width={150}
          height={80}
        />
      </div>
      <div className="flex space-x-4">
        <Searchbar searchText="" />
        <Filterbar filterOptions={filterOptions} />
        <div className='flex items-center'>
          <Image
            src="/images/filters/Filters.png"
            alt="filter-icon"
            width={25}
            height={25}
          />
        </div>
      </div>
      <div>
        <button className="text-white bg-black px-5 py-3 rounded-3xl">
          Sign in
        </button>
      </div>
    </header>
  );
};

export default Header;
