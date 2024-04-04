'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

export const CustomDot = ({ active, sliderRef, index }: any) => {
  const goToSlide = () => {
    const sliderCurrent = sliderRef.current;
    if (!sliderCurrent) return;
    sliderCurrent.slickGoTo(index);
  };
  return (
    <div
      onClick={goToSlide}
      className={`flex h-2 rounded-full transform transition-all duration-300 ease-in-out mt-5,
        ${
          active ? 'w-7 -translate-x-1.5 mr-2 bg-midnight' : 'w-2 bg-gray-400'
        }`}
    ></div>
  );
};

const CitiesServe = () => {
  const sliderRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const customPaging = (i: any) => (
    <CustomDot sliderRef={sliderRef} index={i} active={i === activeIndex} />
  );

  const beforeChange = (current: any, next: any) => setActiveIndex(next);

  const [settings, setSettings] = useState({
    centerMode: true,
    infinite: true,
    centerPadding: '20px',
    speed: 1000,
    slideToScroll: 1,
    slidesToShow: 1,
    slidesPerRow: 1,
    rows: 1,
    dots: true,
  });

  const cities = [
    {
      imageURL: '/images/cities/toronto.png',
      name: 'Toronto',
    },
    {
      imageURL: '/images/cities/montreal.png',
      name: 'Montreal',
    },
    {
      imageURL: '/images/cities/vancouver.png',
      name: 'Vancouver',
    },
    {
      imageURL: '/images/cities/ottawa.png',
      name: 'Ottawa',
    },
  ];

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
    <div className="mt-10 space-y-8 lg:space-y-14 px-5 py-5 w-full xl-2xl:max-w-[1440px]">
      <div className="flex justify-center">
        <h2
          className={`text-[32px] lg:text-5xl font-bold ${merriweather.className}`}
        >
          Cities serve
        </h2>
      </div>
      <div className="flex justify-between overflow-hidden h-[500px]">
        <Slider
          ref={sliderRef}
          className="h-[480px] lg:h-[440px] w-full"
          {...settings}
          customPaging={customPaging}
          beforeChange={beforeChange}
        >
          {cities.map((city) => (
            <div key={city.imageURL} className="pr-5">
              <div className="relative h-[440px] lg:h-[400px] min-w-[303px]">
                <Image
                  src={city.imageURL}
                  alt="City Image"
                  fill
                  className="absolute inset-0 object-cover"
                />
                <div className="flex flex-col items-center justify-center w-full h-full absolute text-white">
                  <div className="">
                    <h3
                      className={`text-[40px] font-bold ${merriweather.className}`}
                    >
                      {city.name}
                    </h3>
                    <p className="flex flex-col text-sm">
                      <span>Lorem ipsum dolor sit amet,</span>
                      <span>consectetur adipiscing elit</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default CitiesServe;
