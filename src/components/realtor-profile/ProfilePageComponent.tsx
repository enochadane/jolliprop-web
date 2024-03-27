'use client';

import React from 'react';

import NavBar from '@/components/realtor-profile/NavBar';
import TitleBar from '@/components/realtor-profile/TitleBar';
import About from '@/components/realtor-profile/About';
import Services from '@/components/realtor-profile/Services';
import Testimonials from '@/components/realtor-profile/Testimonials';
import PropertySearch from '@/components/realtor-profile/PropertySearch';
import CitiesServe from '@/components/realtor-profile/CitiesServe';
import HomeValuation from '@/components/realtor-profile/HomeValuation';

const ProfilePageComponent = () => {
  return (
    <div className="mt-[89px] max-w-[1440px] overflow-x-hidden">
      <NavBar />
      <TitleBar />
      <About />
      <Services />
      <Testimonials />
      <PropertySearch />
      <CitiesServe />
      <HomeValuation />
    </div>
  );
};

export default ProfilePageComponent;
