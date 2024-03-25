import React from 'react';
import Image from 'next/image';

import PrimaryButton from '@/components/common/PrimaryButton';

const TitleBar = () => {
  return (
    <div className="flex flex-col w-full lg:flex-row pt-8 bg-frost-blue">
      <div className="flex flex-col justify-center space-y-5 p-5 lg:p-16 lg:w-1/2">
        <p className="text-[56px] font-bold" style={{ lineHeight: '67.77px' }}>
          Dream home with Leonardo L.
        </p>
        <p className="text-xl text-slate-gray-800">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua
        </p>
        <PrimaryButton
          label="Contact now"
          onClick={() => {}}
          className="text-white py-3 text-lg font-semibold w-full lg:w-auto"
        />
      </div>
      <div className="relative h-[450px] lg:h-auto lg:w-1/2 overflow-x-hidden">
        <div className="">
          <Image
            src="/images/place-holders/realtor.png"
            alt="Listing Image"
            fill
            sizes="100vw"
            className="z-10 absolute bottom-0"
            style={{
              objectFit: 'fill',
            }}
          />
        </div>
        <div>
          <Image
            src="/images/ellipse_lg.png"
            alt="ellipse"
            className="absolute bottom-0 -right-1/4 h-72"
            width={675}
            height={675}
          />
          <Image
            src="/images/ellipse_md.png"
            className="absolute bottom-0 -right-1/3 h-48"
            alt="ellipse"
            width={600}
            height={600}
          />
          <Image
            src="/images/ellipse_sm.png"
            className="absolute bottom-0 -right-1/3 h-24"
            alt="ellipse"
            width={500}
            height={500}
          />
        </div>
      </div>
    </div>
  );
};

export default TitleBar;
