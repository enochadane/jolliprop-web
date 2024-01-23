import React from 'react';
import Image from 'next/image';
import { IoNotificationsOutline } from 'react-icons/io5';

import Searchbar from './Searchbar';
import Filterbar from './Filterbar';
import { MdFavoriteBorder, MdKeyboardArrowDown } from 'react-icons/md';

type HeaderProps = {
  loggedInUser: boolean;
};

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

const Header = ({ loggedInUser }: HeaderProps) => {
  return (
    <header className="flex justify-around items-center border-b py-5 font-mono">
      <div className="hidden lg:block">
        <Image
          src="/images/logo_with_name.png"
          alt="Jolliprop Logo"
          width={150}
          height={80}
        />
      </div>
      <div className="lg:hidden">
        <Image
          src="/images/logo.png"
          alt="Jolliprop Logo"
          width={40}
          height={30}
        />
      </div>
      <div className="">
        <Searchbar searchText="" />
      </div>
      <div>
        <Filterbar filterOptions={filterOptions} />
      </div>
      <div className="flex items-center">
        <Image
          src="/images/filters/Filters.png"
          alt="filter-icon"
          width={24}
          height={24}
        />
      </div>
      <div className="hidden lg:block w-2 h-7 border-r-2"></div>
      <div className="hidden lg:flex">
        {loggedInUser ? (
          <div className="flex space-x-5 justify-evenly items-center">
            <IoNotificationsOutline size={25} />
            <div className="relative">
              <MdFavoriteBorder size={25} />
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full absolute top-0 right-0"></div>
            </div>
            <div className="flex">
              <Image
                src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
                alt="User Profile"
                width={35}
                height={35}
                className="rounded-full"
              />
              <div className="flex items-center">
                <MdKeyboardArrowDown size={20} color="gray" />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <button className="text-white bg-black px-5 py-3 rounded-3xl">
              Sign in
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
