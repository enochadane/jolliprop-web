'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IoNotificationsOutline } from 'react-icons/io5';

import Searchbar from './Searchbar';
import Filterbar from './filters/Filterbar';
import { MdFavoriteBorder, MdKeyboardArrowDown } from 'react-icons/md';
import PrimaryButton from '@components/common/PrimaryButton';
import { useAuthContext } from '@/context/AuthContext';
import { useListingsContext } from '@/context/ListingsContext';

const Header = () => {
  const { userIsLoggedIn, setUserIsLoggedIn } = useAuthContext();
  const { filters, setFilters } = useListingsContext();

  return (
    <header className="flex justify-between items-center border-b bg-white px-5 md:px-10 xl:px-16 py-5 fixed top-0 left-0 right-0 z-30">
      <div className="flex space-x-4 w-full lg:w-auto">
        <Link
          href="/"
          onClick={() => {
            setFilters({ ...filters, page: 0 });
          }}
        >
          <div className="hidden lg-xl:block">
            <Image
              src="/images/logo_with_name.png"
              alt="Jolliprop Logo"
              width={200}
              height={55}
            />
          </div>
          <div className="lg-xl:hidden">
            <Image
              src="/images/logo.png"
              alt="Jolliprop Logo"
              width={40}
              height={30}
            />
          </div>
        </Link>
        <div className="flex items-center space-x-4 w-full">
          <Searchbar />
          <Filterbar />
        </div>
      </div>
      {userIsLoggedIn && (
        <div className="hidden lg:block w-2 h-7 border-r-2"></div>
      )}
      <div className="hidden lg:flex">
        {userIsLoggedIn ? (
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
          <PrimaryButton
            label="Sign in"
            className="py-3 text-white font-semibold"
            onClick={() => {
              setUserIsLoggedIn(true);
            }}
          />
        )}
      </div>
    </header>
  );
};

export default Header;
