'use client';

import React, { useEffect, useRef, useState } from 'react';

import NavBar from '@/components/realtor-profiles/design-1/NavBar';
import TitleBar from '@/components/realtor-profiles/design-1/TitleBar';
import About from '@/components/realtor-profiles/design-1/About';
import Services from '@/components/realtor-profiles/design-1/Services';
import Testimonials from '@/components/realtor-profiles/design-1/Testimonials';
import PropertySearch from '@/components/realtor-profiles/design-1/PropertySearch';
import CitiesServe from '@/components/realtor-profiles/design-1/CitiesServe';
import HomeValuation from '@/components/realtor-profiles/design-1/HomeValuation';
import PrimaryButton from '@components/common/PrimaryButton';

const ProfilePageComponent = () => {
  const [isScrollingUp, setIsScrollingUp] = useState(false);

  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const testimonialsRef = useRef(null);

  const scrollToRef = {
    about: aboutRef,
    services: servicesRef,
    testimonials: testimonialsRef,
  };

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
    <div className="mt-[89px] overflow-x-hidden overflow-y-auto relative">
      <div className="flex flex-col items-center">
        <NavBar scrollToRef={scrollToRef} />
        <TitleBar />
      </div>
      <div ref={aboutRef}>
        <About />
      </div>
      <div ref={servicesRef} className="flex justify-center mt-16">
        <Services />
      </div>
      <div ref={testimonialsRef} className="mt-16">
        <Testimonials />
      </div>
      <div className="flex flex-col lg:items-center">
        <PropertySearch />
      </div>
      <div className="flex flex-col lg:items-center">
        <CitiesServe />
      </div>
      <div className="flex justify-center">
        <HomeValuation />
      </div>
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
