import React from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';

import PrimaryButton from '@/components/common/PrimaryButton';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const HomeValuation = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:justify-between bg-light-frost mx-5 rounded-lg lg:rounded-3xl mb-10 max-w-[1440px]">
      <div className="lg:hidden relative h-[199px]">
        <Image
          src="/images/home_valuation_design_3_sm.png"
          alt="Listing Image"
          fill
          className="absolute inset-0 z-10 object-cover rounded-t-lg"
        />
      </div>
      <div className="flex flex-col justify-center lg:w-1/2 space-y-8 py-16 px-5 lg:px-16">
        <div className="space-y-5">
          <h2
            className={`text-2xl lg:text-[36px] font-bold ${merriweather.className}`}
          >
            Free Home Valuation
          </h2>
          <p className="text-dark-graphite-gray text-base lg:text-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div>
          <PrimaryButton
            className="text-white bg-custom-blue py-3 font-semibold"
            label="Get a free home valuation"
            onClick={() => {}}
          />
        </div>
      </div>
      <div className="hidden lg:flex relative w-1/2">
        <Image
          src="/images/home_valuation_design_3.png"
          alt="Listing Image"
          fill
          className="absolute inset-0 z-10 object-cover rounded-r-3xl"
        />
      </div>
    </div>
  );
};

export default HomeValuation;
