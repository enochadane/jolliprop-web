'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const CitiesServe = () => {
  const [settings, setSettings] = useState({
    centerMode: true,
    infinite: true,
    centerPadding: '10px',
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
        newSettings.dots = false;
        newSettings.centerPadding = '0px';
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
    <div className="w-full xl-2xl:w-[1440px] mt-10 space-y-10 px-5">
      <div className="flex justify-center">
        <h2 className="text-[28px] lg:text-5xl font-semibold">Cities serve</h2>
      </div>
      <div className="flex justify-between overflow-hidden h-[500px] lg:h-[480px]">
        <Slider className="h-[440px] lg:h-[400px] w-full" {...settings}>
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
