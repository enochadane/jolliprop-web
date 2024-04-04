'use client';

import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Merriweather } from 'next/font/google';

import { dummyListings } from '@/utils/placeholder-data';
import ListingItemCard from '@components/realtor-profiles/common/ListingItemCard';
import PrimaryButton from '@/components/common/PrimaryButton';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const PropertySearch = () => {
  const [settings, setSettings] = useState({
    centerMode: true,
    infinite: true,
    centerPadding: '10px',
    speed: 1000,
    slideToScroll: 1,
    slidesToShow: 1,
    rows: 1,
    dots: false,
  });

  useEffect(() => {
    const handleResize = () => {
      const newSettings = { ...settings };
      if (window.innerWidth >= 1300) {
        newSettings.slidesToShow = 4;
        newSettings.centerPadding = '0px';
      } else if (window.innerWidth >= 1064) {
        newSettings.slidesToShow = 3;
      } else if (window.innerWidth >= 768) {
        newSettings.slidesToShow = 2;
      } else {
        newSettings.slidesToShow = 1;
      }
      setSettings(newSettings);
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col space-y-5 py-10 px-5 lg:px-10 w-full xl-2xl:max-w-[1440px]">
      <div className="flex justify-center items-center">
        <div className="flex flex-col items-center text-white">
          <h2
            className={`text-[32px] font-bold lg:text-[56px] ${merriweather.className}`}
          >
            Property Search
          </h2>
          <p className="text-base lg:text-xl font-medium">
            We have 30 fresh properties for you
          </p>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="">
          <PrimaryButton
            className="text-white bg-custom-blue border border-white text-base font-semibold w-full py-2"
            label="See All Properties"
            onClick={() => {}}
          />
        </div>
      </div>

      <div className="h-[500px]">
        <Slider {...settings} arrows={false}>
          {dummyListings.slice(0, 4).map((listing) => {
            return (
              <div key={listing.uuid} className="pr-5">
                <div className="bg-white p-3">
                  <ListingItemCard listing={listing} />
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </div>
  );
};

export default PropertySearch;
