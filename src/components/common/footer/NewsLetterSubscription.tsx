/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import Image from 'next/image';

import PrimaryButton from '../PrimaryButton';

const NewsLetterSubscription = () => {
  return (
    <div className="flex flex-col lg:flex-row space-y-12 lg:space-y-0 justify-between lg:h-64 bg-frost-blue py-20 px-10 relative overflow-x-hidden">
      <div className="">
        <p className="text-lg text-gray-500">Subscribe our newsletter</p>
        <h2 className="text-3xl font-medium">Join our Mailing list</h2>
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
            className="py-3 text-white font-semibold"
            onClick={() => {}}
          />
        </div>
      </div>
      <Image
        src="/images/ellipse_lg.png"
        alt="ellipse"
        className="absolute bottom-0 lg:right-0 -right-10 h-44 sm:h-60 lg:h-64"
        width={675}
        height={675}
      />
      <Image
        src="/images/ellipse_md.png"
        className="absolute bottom-0 lg:right-0 -right-20 h-32 sm:h-44"
        alt="ellipse"
        width={600}
        height={600}
      />
      <Image
        src="/images/ellipse_sm.png"
        className="absolute bottom-0 lg:right-0 -right-28"
        alt="ellipse"
        width={500}
        height={500}
      />
    </div>
  );
};

export default NewsLetterSubscription;
