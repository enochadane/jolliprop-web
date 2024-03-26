'use client';

import React, { useEffect, useRef, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import ListingItem from '@components/listings/ListingItem';
import { dummyListings } from '@/utils/placeholder-data';
import PrimaryButton from '@components/common/PrimaryButton';

export const CustomDot = ({ active, sliderRef, index }: any) => {
  const goToSlide = () => {
    const sliderCurrent = sliderRef.current;
    if (!sliderCurrent) return;
    sliderCurrent.slickGoTo(index);
  };
  return (
    <div
      onClick={goToSlide}
      className={`flex h-3  rounded-full transform transition-all duration-300 ease-in-out,
        ${active ? 'bg-blue-500 w-7 -translate-x-1.5' : 'w-3 bg-gray-100'}`}
    ></div>
  );
};

const PropertySearch = () => {
  const sliderRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const [settings, setSettings] = useState({
    centerMode: true,
    infinite: true,
    centerPadding: '0px',
    speed: 1000,
    slideToScroll: 1,
    slidesToShow: 1,
    // slidesPerRow: 1,
    rows: 1,
    // nextArrow: <SampleNextArrow />,
    // prevArrow: <SamplePrevArrow />,
    dots: true,

    // customPaging: (i: any) => (
    //   <CustomDot sliderRef={sliderRef} index={i} active={i === activeIndex} />
    // ),
    beforeChange: (current: any, next: any) => setActiveIndex(next),
  });

  useEffect(() => {
    const handleResize = () => {
      const newSettings = { ...settings };
      if (window.innerWidth >= 1300) {
        newSettings.slidesToShow = 4;
        newSettings.dots = false;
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
  }, []);

  return (
    <div className="flex flex-col mt-10 space-y-8">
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
      {/* <div className="hidden lg:flex py-5">
        {dummyListings.slice(0, 4).map((listing) => {
          return (
            <div
              key={listing.uuid}
              className="lg:grid-cols-3 lg-xl:grid-cols-4 gap-8 w-full px-5"
            >
              <ListingItem liked={false} listing={listing} />
            </div>
          );
        })}
      </div> */}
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
