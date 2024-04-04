import React from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';

import PrimaryButton from '@/components/common/PrimaryButton';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const HomeValuation = () => {
  return (
    <div className="flex ">
      <div className="hidden lg:flex w-1/2 relative h-[566px]">
        <Image
          src="/images/home_valuation_design_2.png"
          alt="Listing Image"
          fill
          className="absolute inset-0 z-10 object-cover"
        />
      </div>
      <div className="flex flex-col justify-center lg:w-1/2 space-y-16 py-16 px-5 lg:px-16">
        <div className="space-y-5">
          <h2
            className={`text-2xl lg:text-[36px] font-bold ${merriweather.className}`}
          >
            Free Home Valuation
          </h2>
          <p className="text-midnight lg:text-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div>
          <PrimaryButton
            className="text-white bg-golden-tangerine py-3 font-semibold"
            label="Get a free home valuation"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default HomeValuation;
