'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import MenuItem from '@/components/realtor-profiles/common/MenuItem';

const NavBar = ({ scrollToRef }: { scrollToRef: any }) => {
  const [openMenuItem, setOpenMenuItem] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenuItem = () => {
    setOpenMenuItem(false);
  };

  const handleButtonClick = (ref: any) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`flex justify-center ${
        isScrolled
          ? 'fixed top-[87px] lg:top-[89px] left-0 right-0 z-50 shadow-sm bg-white'
          : ''
      }`}
    >
      <div className="flex py-4 justify-between w-full xl-2xl:w-[1440px]">
        <p
          className="lg:w-1/3 pl-5 lg:pl-16 text-xl font-semibold"
          style={{ lineHeight: '24.5px' }}
        >
          Leonardo L.
        </p>
        <div className="hidden lg:flex w-2/3 space-x-8 text-midnight">
          <button onClick={() => handleButtonClick(scrollToRef.about)}>
            About Me
          </button>
          <button onClick={() => handleButtonClick(scrollToRef.services)}>
            My Services
          </button>
          <button onClick={() => handleButtonClick(scrollToRef.testimonials)}>
            Testimonials
          </button>
          <button onClick={() => handleButtonClick(scrollToRef.testimonials)}>
            Video Testimonials
          </button>
        </div>
        <button
          className="pr-5 lg:hidden"
          onClick={() => {
            setOpenMenuItem(!openMenuItem);
          }}
        >
          <Image
            src="/images/icons/menu-burger.png"
            alt="filter-icon"
            width={24}
            height={24}
            className="w-full h-auto"
          />
        </button>
        {openMenuItem && (
          <MenuItem
            onClose={closeMenuItem}
            name="Leonardo L."
            scrollToRef={scrollToRef}
          />
        )}
      </div>
    </div>
  );
};

export default NavBar;
