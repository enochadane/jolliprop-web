'use client';

import React, { useEffect, useState } from 'react';

import NavBar from '@/components/realtor-profile/NavBar';
import TitleBar from '@/components/realtor-profile/TitleBar';
import About from '@/components/realtor-profile/About';
import Services from '@/components/realtor-profile/Services';
import Testimonials from '@/components/realtor-profile/Testimonials';
import PropertySearch from '@/components/realtor-profile/PropertySearch';
import CitiesServe from '@/components/realtor-profile/CitiesServe';
import HomeValuation from '@/components/realtor-profile/HomeValuation';
import PrimaryButton from '@components/common/PrimaryButton';

const ProfilePageComponent = () => {
  const [isScrollingUp, setIsScrollingUp] = useState(false);

  useEffect(() => {
    let prevScrollPos = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      setIsScrollingUp(prevScrollPos > currentScrollPos);
      prevScrollPos = currentScrollPos;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="mt-[89px] max-w-[1440px] overflow-hidden relative">
      <NavBar />
      <TitleBar />
      <About />
      <Services />
      <Testimonials />
      <PropertySearch />
      <CitiesServe />
      <HomeValuation />
      <div
        className={`transition-all duration-300 z-50 ${
          isScrollingUp ? 'translate-y-0' : 'translate-y-20'
        } fixed bottom-5 right-5`}
      >
        <PrimaryButton
          className="text-white py-3.5 lg:text-xl rounded-full font-semibold"
          label="Message me"
          imageSrc="/images/icons/message.png"
          onClick={() => {}}
        />
      </div>
    </div>
  );
};

export default ProfilePageComponent;
