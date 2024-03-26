import React from 'react';
import Image from 'next/image';

const Testimonials = () => {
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
      <div className="py-10 px-5 md:py-20 md:px-10 space-y-10 lg:w-1/2">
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
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Mauris
            sit amet placerat justo, sit amet finibus risus. Cras aliquam nisl
            metus, vitae molestie est bibendum sit amet. Pellentesque porttitor.
          </p>
        </div>
        <div className="flex justify-center lg:justify-start">
          <div className="flex justify-center relative w-[41px] lg:w-16">
            <Image
              src="/images/place-holders/carousel.png"
              alt="Listing Image"
              width={57}
              height={41}
              className="absolute h-auto w-full"
            />
          </div>
        </div>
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
