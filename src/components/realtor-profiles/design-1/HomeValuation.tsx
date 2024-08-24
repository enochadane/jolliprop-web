import React from 'react';
import Image from 'next/image';

import PrimaryButton from '@components/common/PrimaryButton';

const HomeValuation = () => {
  return (
    <div className="w-[1440px] px-5">
      <div className="relative overflow-hidden -z-20 bg-frost-blue rounded-xl px-6 py-8">
        <div className="lg:w-2/3 space-y-10 px-10 py-5">
          <div className="space-y-5">
            <h2 className="text-[28px] lg:text-4xl font-semibold lg:font-bold">
              Free Home Valuation
            </h2>
            <p className="text-midnight lg:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div>
            <PrimaryButton
              className="text-white py-3 font-semibold"
              label="Get a free home valuation"
              onClick={() => {}}
            />
          </div>
        </div>
        <div className="lg:hidden">
          <Image
            src="/images/ellipse_lg.png"
            alt="ellipse"
            width={675}
            height={675}
            className="absolute bottom-0 -right-1/4"
          />
          <Image
            src="/images/ellipse_md.png"
            alt="ellipse"
            width={600}
            height={600}
            className="absolute -z-10 bottom-0 -right-1/3 sm:-right-1/3"
          />
          <Image
            src="/images/ellipse_sm.png"
            alt="ellipse"
            width={500}
            height={500}
            className="absolute bottom-0 -right-1/2 sm:-right-1/3"
          />
        </div>
        <div className="hidden lg:flex">
          <Image
            src="/images/home_valuation.png"
            alt="Listing Image"
            fill
            className="absolute inset-0 z-10 object-contain object-right"
          />
          <Image
            src="/images/home_valuation_ellipse_md.png"
            alt="Listing Image"
            fill
            className="absolute inset-0 z-0 object-contain object-right"
          />
          <Image
            src="/images/home_valuation_ellipse_lg.png"
            alt="Listing Image"
            fill
            className="absolute inset-0 z-0 object-contain object-right"
          />
        </div>
      </div>
    </div>
  );
};

export default HomeValuation;
