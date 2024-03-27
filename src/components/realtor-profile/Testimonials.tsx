'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';

import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export const CustomDot = ({ active, sliderRef, index }: any) => {
  const goToSlide = () => {
    const sliderCurrent = sliderRef.current;
    if (!sliderCurrent) return;
    sliderCurrent.slickGoTo(index);
  };
  return (
    <div
      onClick={goToSlide}
      className={`flex h-2 bg-white rounded-full transform transition-all duration-300 ease-in-out,
        ${active ? 'w-7 -translate-x-1.5 mr-2' : 'w-2'}`}
    ></div>
  );
};

function SampleNextArrow() {
  return <div></div>;
}

function SamplePrevArrow() {
  return <div></div>;
}

const Testimonials = () => {
  const sliderRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const settings = {
    centerMode: true,
    infinite: true,
    centerPadding: '0px',
    slideToScroll: 1,
    slidesToShow: 1,
    slidesPerRow: 1,
    rows: 1,
    dots: true,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 3000,
    cssEase: 'linear',
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,

    customPaging: (i: any) => (
      <CustomDot sliderRef={sliderRef} index={i} active={i === activeIndex} />
    ),
    beforeChange: (current: any, next: any) => setActiveIndex(next),
  };

  return (
    <div className="flex flex-col lg:flex-row-reverse relative bg-secondary mt-20 text-white overflow-hidden">
      <div className="w-full lg:w-1/2 lg:p-5 z-10">
        <div className="relative h-[293px] md:h-[450px] lg:h-[532px] w-full">
          <Image
            src="/images/place-holders/testimonials.png"
            alt="Listing Image"
            fill
            sizes="100vw"
            className=""
            style={{
              objectFit: 'cover',
            }}
          />
        </div>
      </div>
      <div className="py-8 px-5 lg:px-10 lg:w-1/2">
        <Slider className="py-10 lg:py-20 z-20" {...settings}>
          <div className="px-5 space-y-10">
            <div className="flex justify-between">
              <div className="lg:space-y-10">
                <h2 className="hidden lg:flex text-5xl font-semibold">
                  Testimonials
                </h2>
                <p className="text-lg lg:text-xl">- Ani Smith</p>
              </div>
              <div className="relative w-[41px] lg:w-[89px]">
                <Image
                  src="/images/icons/quote.png"
                  alt="Listing Image"
                  width={57}
                  height={41}
                  className="absolute h-auto w-full"
                />
              </div>
            </div>
            <div className="">
              <p className="text-lg lg:text-[22px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Mauris sit amet placerat justo, sit amet finibus risus. Cras
                aliquam nisl metus, vitae molestie est bibendum sit amet.
                Pellentesque porttitor.
              </p>
            </div>
          </div>
          <div className="px-5 space-y-10">
            <div className="flex justify-between">
              <div className="lg:space-y-10">
                <h2 className="hidden lg:flex text-5xl font-semibold">
                  Testimonials
                </h2>
                <p className="text-lg lg:text-xl">- Darren Jarret</p>
              </div>
              <div className="relative w-[41px] lg:w-[89px]">
                <Image
                  src="/images/icons/quote.png"
                  alt="Listing Image"
                  width={57}
                  height={41}
                  className="absolute h-auto w-full"
                />
              </div>
            </div>
            <div className="">
              <p className="text-lg lg:text-[22px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Mauris sit amet placerat justo, sit amet finibus risus. Cras
                aliquam nisl metus, vitae molestie est bibendum sit amet.
                Pellentesque porttitor.
              </p>
            </div>
          </div>
          <div className="px-5 space-y-10">
            <div className="flex justify-between">
              <div className="lg:space-y-10">
                <h2 className="hidden lg:flex text-5xl font-semibold">
                  Testimonials
                </h2>
                <p className="text-lg lg:text-xl">- Ryan Closs</p>
              </div>
              <div className="relative w-[41px] lg:w-[89px]">
                <Image
                  src="/images/icons/quote.png"
                  alt="Listing Image"
                  width={57}
                  height={41}
                  className="absolute h-auto w-full"
                />
              </div>
            </div>
            <div className="">
              <p className="text-lg lg:text-[22px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                Mauris sit amet placerat justo, sit amet finibus risus. Cras
                aliquam nisl metus, vitae molestie est bibendum sit amet.
                Pellentesque porttitor.
              </p>
            </div>
          </div>
        </Slider>
      </div>

      <div className="lg:hidden">
        <Image
          src="/images/ellipse_gray_lg_mobile.png"
          alt="ellipse"
          className="absolute bottom-0 right-0 sm:-bottom-28 sm:h-96"
          width={675}
          height={675}
        />
        <Image
          src="/images/ellipse_gray_md_mobile.png"
          className="absolute bottom-0 right-0"
          alt="ellipse"
          width={600}
          height={600}
        />
        <Image
          src="/images/ellipse_gray_sm_mobile.png"
          className="absolute bottom-0 -right-10"
          alt="ellipse"
          width={500}
          height={500}
        />
      </div>
      <div className="hidden lg:flex">
        <Image
          src="/images/ellipse_gray_lg.png"
          alt="ellipse"
          className="absolute bottom-0 left-0 w-8/12"
          width={675}
          height={675}
        />
        <Image
          src="/images/ellipse_gray_md.png"
          className="absolute bottom-0 left-0 w-7/12"
          alt="ellipse"
          width={600}
          height={600}
        />
        <Image
          src="/images/ellipse_gray_sm.png"
          className="absolute bottom-0 left-0 w-6/12"
          alt="ellipse"
          width={500}
          height={500}
        />
      </div>
    </div>
  );
};

export default Testimonials;
