'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import PrimaryButton from '@components/common/PrimaryButton';
import Navbar from '@components/realtor-profiles/design-3/Navbar';
import Titlebar from '@components/realtor-profiles/design-3/Titlebar';
import About from '@components/realtor-profiles/design-3/About';
import Services from '@components/realtor-profiles/design-3/Services';
import Testimonials from '@components/realtor-profiles/design-3/Testimonials';
import PropertySearch from '@components/realtor-profiles/design-3/PropertySearch';
import CitiesServe from '@components/realtor-profiles/design-3/CitiesServe';
import HomeValuation from '@components/realtor-profiles/design-3/HomeValuation';
import NewsLetterSubscription from '@components/realtor-profiles/common/NewsLetterSubscription';
import Footer from '@components/realtor-profiles/common/Footer';

const ProfilePageComponent = () => {
  const [isScrollingUp, setIsScrollingUp] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const testimonialsRef = useRef(null);

  const scrollToRef = {
    about: aboutRef,
    services: servicesRef,
    testimonials: testimonialsRef,
  };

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
    <div className="flex justify-center overflow-y-auto overflow-x-hidden w-full h-full z-30 bg-white">
      <div className="w-full h-full">
        <div className="relative h-[812px] lg:h-[767px]">
          <Image
            src="/images/place-holders/profile-3-bg.png"
            alt="Listing Image"
            fill
            className="absolute inset-0 -z-10 object-cover object-left"
          />
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent opacity-50" />
          </div>
          <div
            className={`flex justify-center w-full ${
              isScrolled
                ? 'fixed top-0 left-0 right-0 z-50 shadow-sm bg-gradient-to-br from-gray-600 via-gray-900 to-black'
                : ''
            }`}
          >
            <Navbar scrollToRef={scrollToRef} />
          </div>
          <div className="flex justify-center w-full h-full">
            <Titlebar />
          </div>
        </div>
        <div ref={aboutRef} className="flex justify-center mt-16">
          <About />
        </div>
        <div className="px-5 lg:px-10 mt-12">
          <hr />
        </div>
        <div ref={servicesRef} className="flex justify-center mt-16 px-5">
          <Services />
        </div>
        <div
          ref={testimonialsRef}
          className="flex justify-center lg:items-center mt-16"
        >
          <Testimonials />
        </div>
        <div className="flex flex-col lg:items-center mt-16 bg-custom-blue">
          <PropertySearch />
        </div>
        <div className="flex flex-col lg:items-center">
          <CitiesServe />
        </div>
        <div className="flex justify-center">
          <HomeValuation />
        </div>
        <div className="flex justify-center bg-custom-blue">
          <NewsLetterSubscription design={3} />
        </div>
        <div className="flex justify-center">
          <Footer design={3} name="George Verno" />
        </div>
        <div
          className={`transition-all duration-300 z-50 ${
            isScrollingUp ? 'translate-y-0' : 'translate-y-20'
          } fixed bottom-5 right-5`}
        >
          <PrimaryButton
            className="text-midnight border border-midnight bg-white py-3.5 text-base lg:text-xl rounded-full font-semibold"
            label="Message me"
            imageSrc="/images/icons/message-black.png"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePageComponent;
