/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
import { HiMiniMagnifyingGlass, HiXMark } from 'react-icons/hi2';
import { Merriweather } from 'next/font/google';

import PrimaryButton from '@/components/common/PrimaryButton';
import MenuItem from '@components/realtor-profiles/common/MenuItem';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const Navbar = ({ scrollToRef }: { scrollToRef: any }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleButtonClick = (ref: any) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`flex justify-between items-center w-full px-5 lg:px-10 py-5 ${
        isScrolled
          ? 'fixed top-0 left-0 right-0 z-50 shadow-sm bg-gradient-to-br from-gray-600 via-gray-900 to-black'
          : 'xl-2xl:w-[1440px]'
      }`}
    >
      <button
        className="pr-5 lg:hidden"
        onClick={() => {
          setOpenMenuItem(!openMenuItem);
        }}
      >
        <img src="/images/icons/menu-burger-white.png" alt="menu-burger-icon" />
      </button>
      {openMenuItem && (
        <MenuItem onClose={closeMenuItem} scrollToRef={scrollToRef} />
      )}

      <div className="text-white">
        <h2 className={`text-xl font-bold ${merriweather.className}`}>
          George Verno
        </h2>
      </div>

      <div className="hidden lg:flex space-x-8 text-white">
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

      <div className="flex items-center space-x-8">
        <div className="hidden lg:flex items-center justify-start space-x-2 rounded-full border bg-white px-2 py-2 focus:outline-none">
          <HiMiniMagnifyingGlass className="pl-2 h-7 w-7" />
          <input
            type="text"
            placeholder="Search properties"
            className="bg-transparent focus:outline-none w-full"
          />
        </div>
        {isSearchOpen && (
          <div className="flex lg:hidden items-center justify-start absolute inset-0 left-20 right-20">
            <div className="flex items-center justify-start space-x-2 rounded-full border w-full bg-white px-2 py-2 focus:outline-none">
              <HiMiniMagnifyingGlass className="pl-2 h-7 w-7" />
              <input
                type="text"
                placeholder="Search properties"
                className="bg-transparent focus:outline-none w-full"
              />
            </div>
          </div>
        )}
        <button onClick={toggleSearch} className="lg:hidden">
          {isSearchOpen ? (
            <HiXMark className="pl-2 h-7 w-7 text-white" />
          ) : (
            <HiMiniMagnifyingGlass className="pl-2 h-7 w-7 text-white" />
          )}
        </button>
        <div className="hidden lg-xl:flex">
          <PrimaryButton
            className="text-white font-semibold bg-custom-blue py-2"
            label="Sign Up"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
