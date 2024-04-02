/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { Merriweather } from 'next/font/google';

import PrimaryButton from '@/components/common/PrimaryButton';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

type NewsLetterSubscriptionProps = {
  design: number;
};

const NewsLetterSubscription = ({ design }: NewsLetterSubscriptionProps) => {
  return (
    <div
      className={`flex flex-col lg:flex-row space-y-10 lg:space-y-0 justify-between py-10 lg:py-16 px-5 relative overflow-x-hidden ${
        design === 2 ? 'bg-black' : 'bg-custom-blue'
      }`}
    >
      <div className="">
        <p className="text-white">Subscribe our newsletter</p>
        <h2
          className={`text-[28px] text-white font- ${merriweather.className}`}
        >
          Get email for new sell house
        </h2>
      </div>
      <div className="flex flex-col lg:flex-row justify-end items-end lg:items-center space-y-3 lg:space-y-0 z-10 w-full lg:w-1/2">
        <div className="flex justify-start lg:mr-5 relative items-center space-x-2 border bg-white pl-5 py-3 focus:outline-none font-medium rounded-full w-full lg:w-3/4">
          <img
            src="/images/listing/email.png"
            alt="email icon"
            height={20}
            className=""
          />
          <input
            type="email"
            className="bg-transparent focus:outline-none w-full"
            placeholder="Your email address"
          />
        </div>
        <div className="">
          <PrimaryButton
            label="Submit"
            className={`py-3 text-white border border-white font-semibold ${
              design === 2 ? 'bg-black' : 'bg-custom-blue'
            }`}
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};

export default NewsLetterSubscription;
