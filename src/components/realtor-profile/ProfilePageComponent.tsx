'use client';

import React from 'react';

import NavBar from '@/components/realtor-profile/NavBar';
import TitleBar from '@/components/realtor-profile/TitleBar';
import About from '@/components/realtor-profile/About';
import Services from '@/components/realtor-profile/Services';
import Testimonials from '@/components/realtor-profile/Testimonials';

const ProfilePageComponent = () => {
  return (
    <div className="mt-[89px] max-w-[1440px]">
      <NavBar />
      <TitleBar />
      <About />
      <Services />
      <Testimonials />
    </div>
  );
};

export default ProfilePageComponent;
