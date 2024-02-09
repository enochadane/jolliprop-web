import React from 'react';
import Image from 'next/image';
import { IoNotificationsOutline } from 'react-icons/io5';

import Searchbar from './Searchbar';
import Filterbar from './Filterbar';
import { MdFavoriteBorder, MdKeyboardArrowDown } from 'react-icons/md';
import PrimaryButton from '../PrimaryButton';
import Link from 'next/link';

type HeaderProps = {
  loggedInUser: boolean;
};

const Header = ({ loggedInUser }: HeaderProps) => {
  return (
    <header className="flex justify-between items-center border-b bg-white xs:px-5 sm:px-10 xl:px-16 py-5 fixed top-0 left-0 right-0 z-20">
      <Link href="/">
        <div className="hidden lg-xl:block">
          <Image
            src="/images/logo_with_name.png"
            alt="Jolliprop Logo"
            width={150}
            height={80}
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
      <div className="flex justify-between items-center lg:space-x-4 2xl:space-x-8 w-5/6 sm:w-3/4 md:w-2/3 lg:w-auto">
        <Searchbar />
        <Filterbar />
        <div>
          <Image
            src="/images/filters/Filters.png"
            alt="filter-icon"
            width={32}
            height={32}
            className="w-6 h-6 min-w-6"
          />
        </div>
      </div>
      {loggedInUser && (
        <div className="hidden lg:block w-2 h-7 border-r-2"></div>
      )}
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
          <PrimaryButton label="Sign in" onClick={() => {}} />
        )}
      </div>
    </header>
  );
};

export default Header;
