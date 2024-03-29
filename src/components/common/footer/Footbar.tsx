'use client';

import React, { Dispatch, SetStateAction, useEffect } from 'react';
import Image from 'next/image';

import { useAuthContext } from '@/context/AuthContext';

type FootbarProps = {
  onSortButtonClick: () => void;
  isFootbarHidden: boolean;
  setIsFootbarHidden: Dispatch<SetStateAction<boolean>>;
};

const Footbar = ({
  onSortButtonClick,
  isFootbarHidden,
  setIsFootbarHidden,
}: FootbarProps) => {
  const { userIsLoggedIn } = useAuthContext();

  useEffect(() => {
    let prevScrollPos = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const shouldHide = currentScrollPos > prevScrollPos;

      setIsFootbarHidden(shouldHide);
      prevScrollPos = currentScrollPos;
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`fixed bottom-0 w-full bg-white px-5 md:px-10 py-4 z-20 lg:hidden ${
        isFootbarHidden ? 'hidden' : ''
      }`}
    >
      <div className="flex justify-between">
        {/* <div className="flex flex-col justify-center items-center space-y-1.5">
          <Image
            src="/images/icons/map.png"
            alt="map icon"
            width={25}
            height={25}
          />
          <p className="text-gray-700 text-sm">Maps</p>
        </div> */}
        <div className="flex flex-col justify-center items-center space-y-1.5">
          <Image
            src="/images/icons/notification.png"
            alt="notification icon"
            width={25}
            height={25}
          />
          <p className="text-gray-700 text-sm">Notification</p>
        </div>
        <button
          className="flex flex-col justify-center items-center space-y-1.5"
          onClick={onSortButtonClick}
        >
          <Image
            src="/images/icons/sort.png"
            alt="sort icon"
            width={25}
            height={25}
          />
          <p className="text-gray-700 text-sm">Sort</p>
        </button>
        <div className="flex flex-col justify-center items-center space-y-1.5">
          <Image
            src="/images/icons/favorite.png"
            alt="favorite icon"
            width={25}
            height={25}
          />
          <p className="text-gray-700 text-sm">Favorite</p>
        </div>
        <div className="flex flex-col justify-center items-center space-y-1.5">
          {userIsLoggedIn ? (
            <Image
              src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250"
              alt="User Profile"
              width={35}
              height={35}
              className="rounded-full"
            />
          ) : (
            <Image
              src="/images/icons/profile.png"
              alt="profile icon"
              width={25}
              height={25}
            />
          )}
          <p className="text-gray-700 text-sm">Profile</p>
        </div>
      </div>
    </div>
  );
};

export default Footbar;
