/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

function SampleNextArrow(props: any) {
  const { onClick, activeIndex, testimonialsCount } = props;
  return (
    <button
      className={`z-20 -bottom-5 left-16 absolute w-10 h-10 object-center rounded-full ${
        activeIndex < testimonialsCount - 1 ? 'bg-peach-sorbet' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex justify-center">
        <img
          src="/images/icons/right-arrow.png"
          alt="right arrow"
          height={32}
        />
      </div>
    </button>
  );
}

function SamplePrevArrow(props: any) {
  const { onClick, activeIndex } = props;
  return (
    <button
      className={`z-20 -bottom-5 left-5 absolute w-10 h-10 object-center rounded-full ${
        activeIndex > 0 ? 'bg-peach-sorbet' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex justify-center">
        <img src="/images/icons/left-arrow.png" alt="left arrow" height={32} />
      </div>
    </button>
  );
}

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ani Smith',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mauris sit amet placerat justo, sit amet finibus risus. Cras aliquam nisl metus, vitae molestie est bibendum sit amet. Pellentesque porttitor.',
    },
    {
      name: 'William',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mauris sit amet placerat justo, sit amet finibus risus. Cras aliquam nisl metus, vitae molestie est bibendum sit amet. Pellentesque porttitor.',
    },
    {
      name: 'Peter',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mauris sit amet placerat justo, sit amet finibus risus. Cras aliquam nisl metus, vitae molestie est bibendum sit amet. Pellentesque porttitor.',
    },
  ];

  const settings = {
    centerMode: true,
    infinite: false,
    centerPadding: '0px',
    slideToScroll: 1,
    slidesToShow: 1,
    slidesPerRow: 1,
    rows: 1,
    speed: 1000,
    nextArrow: (
      <SampleNextArrow
        activeIndex={activeIndex}
        testimonialsCount={testimonials.length}
      />
    ),
    prevArrow: <SamplePrevArrow activeIndex={activeIndex} />,

    beforeChange: (current: any, next: any) => setActiveIndex(next),
  };

  return (
    <div className="flex flex-col lg:flex-row lg:mt-16 max-w-[1440px] overflow-x-hidden">
      <div className="relative lg:mt-16 h-[293px] md:h-[450px] lg:h-auto w-full lg:w-1/2">
        <Image
          src="/images/place-holders/testimonials_design_2.png"
          alt="Listing Image"
          fill
          className="object-cover lg:object-contain object-bottom"
        />
      </div>
      <div className="p-5 lg:w-1/2">
        <div className="relative flex justify-start items-center">
          <div className="h-[90px] lg:h-[202px]">
            <Image
              src="/images/icons/quote_black.png"
              alt="Listing Image"
              fill
              className="absolute h-[90px] w-[125px] object-contain object-left"
            />
          </div>
          <div className="absolute bottom-5">
            <h2
              className={`text-[32px] lg:text-[56px] font-bold ${merriweather.className}`}
            >
              Testimonials
            </h2>
          </div>
        </div>
        <div className="">
          <Slider className="py-10 z-20" {...settings}>
            {testimonials.map((testimony) => (
              <div key={testimony.name} className="space-y-10">
                <div className="flex justify-between">
                  <p className="text-lg text-midnight lg:text-black">
                    - {testimony.name}
                  </p>
                </div>
                <div className="">
                  <p className="text-lg text-midnight lg:text-black">
                    {testimony.content}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
