import React from 'react';
import Image from 'next/image';

import PrimaryButton from '@/components/common/PrimaryButton';

const TitleBar = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:justify-center w-full pt-8 relative bg-frost-blue">
      <div className="flex flex-col lg:flex-row lg:justify-center max-w-[1440px]">
        <div className="flex flex-col justify-center space-y-5 p-5 lg:p-16 lg:w-1/2">
          <p
            className="text-[56px] font-bold"
            style={{ lineHeight: '67.77px' }}
          >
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
        <div className="h-[300px] lg:h-1/2 lg:w-1/2 overflow-x-hidden relative lg:static">
          <div className="flex justify-center items-end h-full">
            <Image
              src="/images/place-holders/realtor.png"
              alt="Listing Image"
              fill
              className="absolute inset-0 z-10 object-contain object-bottom lg:object-right-bottom"
            />
          </div>
        </div>
      </div>
      <div>
        <Image
          src="/images/ellipse_lg.png"
          alt="ellipse"
          className="absolute bottom-0 -right-[8%] lg:h-[350px] w-auto"
          width={675}
          height={675}
        />
        <Image
          src="/images/ellipse_md.png"
          className="absolute bottom-0 -right-[10%] lg:h-64 w-auto"
          alt="ellipse"
          width={600}
          height={600}
        />
        <Image
          src="/images/ellipse_sm.png"
          className="absolute bottom-0 -right-[15%] lg:h-32 w-auto"
          alt="ellipse"
          width={500}
          height={500}
        />
      </div>
    </div>
  );
};

export default TitleBar;
