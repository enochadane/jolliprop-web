'use client';

import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import ListingItem from '@components/listings/ListingItem';
import { dummyListings } from '@/utils/placeholder-data';
import PrimaryButton from '@components/common/PrimaryButton';

const PropertySearch = () => {
  const [settings, setSettings] = useState({
    centerMode: true,
    infinite: true,
    centerPadding: '0px',
    speed: 1000,
    slideToScroll: 1,
    slidesToShow: 1,
    rows: 1,
    dots: true,
  });

  useEffect(() => {
    const handleResize = () => {
      const newSettings = { ...settings };
      if (window.innerWidth >= 1300) {
        newSettings.slidesToShow = 4;
        newSettings.dots = false;
      } else if (window.innerWidth >= 1064) {
        newSettings.slidesToShow = 3;
        newSettings.dots = true;
      } else if (window.innerWidth >= 768) {
        newSettings.slidesToShow = 2;
        newSettings.dots = true;
      } else {
        newSettings.slidesToShow = 1;
        newSettings.dots = true;
      }
      setSettings(newSettings);
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col w-full xl-2xl:w-[1440px] mt-10 space-y-8">
      <div className="flex justify-between items-center px-5">
        <div>
          <h2 className="text-[28px] font-bold lg:text-[40px]">
            Property Search
          </h2>
          <p className="text-sm text-custom-gray-800 lg:text-lg lg:font-medium">
            We have 30 fresh properties for you
          </p>
        </div>
        <div className="hidden lg:flex">
          <PrimaryButton
            className="text-white text-base font-semibold w-full py-3"
            label="See All Properties"
            onClick={() => {}}
          />
        </div>
      </div>
      <div className="overflow-hidden h-[500px]">
        <Slider {...settings}>
          {dummyListings.slice(0, 4).map((listing) => {
            return (
              <div key={listing.uuid} className="px-5">
                <ListingItem liked={false} listing={listing} />
              </div>
            );
          })}
        </Slider>
      </div>
      <div className="px-5 lg:hidden">
        <PrimaryButton
          className="text-white text-base font-semibold w-full py-3"
          label="See All Properties"
          onClick={() => {}}
        />
      </div>
    </div>
  );
};

export default PropertySearch;
