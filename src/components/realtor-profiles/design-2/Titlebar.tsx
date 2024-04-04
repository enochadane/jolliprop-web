import React from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';

import PrimaryButton from '@/components/common/PrimaryButton';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const Titlebar = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row max-w-[1440px] px-5 pt-5">
      <div className="relative min-h-[340px] lg:min-h-[540px] lg:w-1/2 overflow-x-hidden">
        <div className="flex justify-center items-end h-full">
          <Image
            src="/images/place-holders/ashley.png"
            alt="Listing Image"
            fill
            className="absolute inset-0 z-10 object-contain object-right-bottom lg:object-bottom"
          />
        </div>
      </div>
      <div className="flex flex-col justify-center space-y-5 lg:w-1/2">
        <div className={`space-y-3 ${merriweather.className}`}>
          <h2 className="text-4xl lg:text-[56px] font-bold">Ashley Reid</h2>
          <p className="text-[28px]">Real Estate Agent, Toppin Team</p>
        </div>
        <p className="text-base lg:text-2xl text-charcoal-gray">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua
        </p>
        <PrimaryButton
          label="Contact me today"
          onClick={() => {}}
          className="text-white py-3 text-base lg:text-lg font-semibold"
        />
      </div>
    </div>
  );
};

export default Titlebar;
