/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { Merriweather } from 'next/font/google';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

type FooterProps = {
  design: number;
  name: string;
};

const Footer = ({ design, name }: FooterProps) => {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-20 space-y-8 lg:space-y-0 py-10 px-5 lg:px-16 max-w-[1440px]">
        <div>
          <h2
            className={`text-xl lg:text-[28px] font-bold lg:font-semibold ${
              design === 3 ? merriweather.className : ''
            }`}
          >
            {name}
          </h2>
          <p className="text-sm text-rich-black">
            Your Friendly Neighbourhood REALTOR®
          </p>
        </div>
        <div className="flex flex-col lg:flex-row space-y-3 lg:space-y-0 lg:space-x-8">
          <p className="text-sm lg:text-base text-rich-black lg:text-black">
            Home Valuation
          </p>
          <p className="text-sm lg:text-base text-rich-black lg:text-black">
            Home Buying Guide
          </p>
          <p className="text-sm lg:text-base text-rich-black lg:text-black">
            Home Selling Guide
          </p>
          <p className="text-sm lg:text-base text-rich-black lg:text-black">
            Mortgage Calculator
          </p>
        </div>
        <div className="flex space-x-4 lg:hidden">
          <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
            <img
              src="/images/footer/socials/twitter.png"
              alt="twitter icon"
              width={22}
              height={20}
            />
          </div>
          <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
            <img
              src="/images/footer/socials/fb.png"
              alt="fb icon"
              width={22}
              height={20}
            />
          </div>
          <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
            <img
              src="/images/footer/socials/insta.png"
              alt="insta icon"
              width={22}
              height={20}
            />
          </div>
          <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
            <img
              src="/images/footer/socials/linkedin.png"
              alt="linkedin icon"
              width={22}
              height={20}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center w-full py-3 bg-frost-white">
        <p className="text-dim-gray">
          <span>&copy;</span> {new Date().getFullYear()} {name}. All Rights
          Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
