'use client';

import React from 'react';
import PrimaryButton from '@/components/common/PrimaryButton';

const RealtorProfile = () => {
  return (
    <div className="mt-[89px]">
      <div className="flex py-4">
        <p
          className="w-1/3 pl-16 text-xl font-semibold"
          style={{ lineHeight: '24.5px' }}
        >
          Leonardo L.
        </p>
        <div className="w-2/3 space-x-8 text-midnight">
          <button>About Me</button>
          <button>My Services</button>
          <button>Testimonials</button>
          <button>Video Testimonials</button>
        </div>
      </div>

      <div className="p-16 bg-frost-blue">
        <div>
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
            className="text-white py-3 text-xl font-semibold"
          />
        </div>
      </div>
    </div>
  );
};

export default RealtorProfile;
