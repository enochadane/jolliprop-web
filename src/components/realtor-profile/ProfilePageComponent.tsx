'use client';

import React from 'react';

import NavBar from '@/components/realtor-profile/NavBar';
import TitleBar from '@/components/realtor-profile/TitleBar';
import About from '@/components/realtor-profile/About';
import Services from '@/components/realtor-profile/Services';

const ProfilePageComponent = () => {
  return (
    <div className="mt-[89px]">
      <NavBar />

      <TitleBar />

      <About />

      <Services />
    </div>
  );
};

export default ProfilePageComponent;
