'use client';

import React, { useEffect, useRef, useState } from 'react';

import PrimaryButton from '@components/common/PrimaryButton';
import Navbar from '@components/realtor-profiles/design-2/Navbar';
import Titlebar from '@components/realtor-profiles/design-2/Titlebar';
import About from '@components/realtor-profiles/design-2/About';
import Services from '@components/realtor-profiles/design-2/Services';
import Testimonials from '@components/realtor-profiles/design-2/Testimonials';
import PropertySearch from '@components/realtor-profiles/design-2/PropertySearch';
import CitiesServe from '@components/realtor-profiles/design-2/CitiesServe';
import HomeValuation from '@components/realtor-profiles/design-2/HomeValuation';
import NewsLetterSubscription from '@/components/realtor-profiles/common/NewsLetterSubscription';
import Footer from '@/components/realtor-profiles/common/Footer';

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
    let prevScrollPos = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      setIsScrollingUp(prevScrollPos > currentScrollPos);
      prevScrollPos = currentScrollPos;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  return (
    <div className="flex justify-center overflow-y-auto w-full z-30 bg-white">
      <div className="w-full h-full">
        <div className="flex flex-col items-center bg-peach-sorbet w-full">
          <div
            className={`flex justify-center w-full ${
              isScrolled
                ? 'fixed top-0 left-0 right-0 bg-peach-sorbet z-50 shadow-sm'
                : ''
            }`}
          >
            <Navbar scrollToRef={scrollToRef} />
          </div>
          <Titlebar />
        </div>
        <div ref={aboutRef} className="flex justify-center">
          <About />
        </div>
        <div ref={servicesRef} className="mt-[300px] lg:mt-10">
          <Services />
        </div>
        <div ref={testimonialsRef} className="flex justify-center">
          <Testimonials />
        </div>
        <div className="px-5 lg:px-10 mt-14">
          <hr />
        </div>
        <div className="flex flex-col lg:items-center">
          <PropertySearch />
        </div>
        <div className="flex flex-col lg:items-center bg-peach-sorbet">
          <CitiesServe />
        </div>
        <HomeValuation />
        <div className=" flex justify-center bg-black">
          <NewsLetterSubscription design={2} />
        </div>
        <div className="flex justify-center">
          <Footer design={2} name="Ashley Reid" />
        </div>
        <div
          className={`transition-all duration-300 z-50 ${
            isScrollingUp ? 'translate-y-0' : 'translate-y-20'
          } fixed bottom-5 right-5`}
        >
          <PrimaryButton
            className="text-white bg-golden-tangerine py-3.5 lg:text-xl rounded-full font-semibold"
            label="Message me"
            imageSrc="/images/icons/message.png"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePageComponent;
