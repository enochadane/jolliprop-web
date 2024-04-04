import React from 'react';
import { Merriweather } from 'next/font/google';

import PrimaryButton from '@/components/common/PrimaryButton';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const Titlebar = () => {
  return (
    <div className="flex justify-center h-[85%] px-10 pt-5 text-white max-w-[1440px]">
      <div className="flex flex-col justify-center items-center space-y-16">
        <div className="flex flex-col justify-center items-center space-y-5 lg:w-3/4">
          <div
            className={`flex justify-center items-center ${merriweather.className}`}
          >
            <h2 className="text-center text-[32px] lg:text-[56px] font-bold">
              Your Friendly Neighbourhood REALTOR®
            </h2>
          </div>
          <p className="text-[1.1rem] text-center">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
        </div>
        <div className="self-center w-full lg:w-auto">
          <PrimaryButton
            label="Contact me today"
            onClick={() => {}}
            className="text-midnight bg-white w-full py-3 text-base font-semibold"
          />
        </div>
      </div>
    </div>
  );
};

export default Titlebar;
