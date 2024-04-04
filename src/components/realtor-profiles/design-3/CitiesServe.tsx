/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const CitiesServe = () => {
  const sliderRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [settings, setSettings] = useState({
    centerMode: true,
    infinite: true,
    centerPadding: '15px',
    speed: 1000,
    slideToScroll: 1,
    slidesToShow: 1,
    slidesPerRow: 1,
    rows: 1,

    beforeChange: (current: any, next: any) => setActiveIndex(next),
  });

  const handlePrevClick = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPrev();
    }
  };

  const handleNextClick = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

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
    <div className="mt-10 space-y-8 lg:space-y-14 px-5 pt-5 w-full">
      <div className="flex justify-center items-center space-x-8">
        <button
          className={`hidden lg:flex relative w-10 h-10 object-center rounded-full  ${
            activeIndex < 3 ? 'bg-misty-gray' : ''
          }`}
          onClick={handlePrevClick}
        >
          <div className="absolute left-3.5 top-3">
            <img
              src="/images/icons/left-arrow.png"
              alt="left arrow"
              height={32}
            />
          </div>
        </button>
        <div className="flex flex-col items-center justify-center">
          <h2
            className={`text-[32px] lg:text-[56px] font-bold ${merriweather.className}`}
          >
            Cities I serve
          </h2>
          <p className="text-base lg:text-xl text-midnight lg:text-dark-charcoal font-medium">
            Providing more than 10+ city in Canada
          </p>
        </div>
        <button
          className={`hidden lg:flex relative z-20 w-10 h-10 object-center rounded-full ${
            activeIndex > 0 ? 'bg-misty-gray' : ''
          }`}
          onClick={handleNextClick}
        >
          <div className="absolute right-3.5 top-3">
            <img
              src="/images/icons/right-arrow.png"
              alt="right arrow"
              height={32}
            />
          </div>
        </button>
      </div>
      <div className="flex justify-between overflow-hidden h-[500px] lg:h-[480px]">
        <Slider
          ref={sliderRef}
          className="h-[480px] lg:h-[480px] w-full"
          {...settings}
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
