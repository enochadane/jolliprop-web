import React from 'react';
import Image from 'next/image';
import { FiMail } from 'react-icons/fi';
import { CiTwitter } from 'react-icons/ci';
import { RiFacebookBoxLine } from 'react-icons/ri';
import { PiInstagramLogo, PiLinkedinLogo } from 'react-icons/pi';

import PrimaryButton from '../PrimaryButton';

type FooterProps = {};

const popularSearch = [
  'Ontario Real Estate',
  'Toronto Houses',
  'Toronto Townhouses',
  'Toronto Condos',
  'Toronto Houses for Rent',
  'Toronto Townhouses for Rent',
  'Toronto Appartement for Rent',
  'Toronto Studio Apartments for Rent',
  'Toronto 1 Bedroom Apartments for Rent',
  'Toronto 2 Bedroom Apartments for Rent',
];

const popularCities = [
  'Ottawa, CA',
  'Edmonton, Alberta',
  'Victoria, British Columbia',
  'Winnipeg, Manitoba',
  'Fredericton, New Brunswick',
  'Halifax, Nova Scotia',
  'Toronto, Ontario',
  'Quebec City, Quebec',
  'Iqaluit, Nunavut',
  'Whitehorse, Yukon',
];

const nearbyCities = [
  'Markham Real Estate',
  'Vaughan Real Estate',
  'Richmond Hill Real Estate',
  'Mississauga Real Estate',
  'Whitchurch-Stouffville Real Estate',
  'Pickering Real Estate',
  'Oakville Real Estate',
  'Aurora Real Estate',
  'King Real Estate',
  'Brampton Real Estate',
];

const buyHouseList = ['Sell a house', 'Sell to rent', 'How it works?'];
const rentHouseList = ['House for rent', 'Apartment for rent', 'How it works?'];
const companyList = ['About us', 'Careers', 'Blog'];

const Footer = (props: FooterProps) => {
  return (
    <div>
      <div className="mx-16">
        <div className="py-10">
          <hr />
        </div>
        <div className="flex flex-col space-y-10 lg:space-y-0 lg:flex-row justify-evenly py-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-5">
              Popular Search
            </h3>
            {popularSearch.map((searchText: string, i) => (
              <p className="py-1">{searchText}</p>
            ))}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-5">
              Popular Cities
            </h3>
            {popularCities.map((city: string, i) => (
              <p className="py-1">{city}</p>
            ))}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-5">
              Nearby Cities
            </h3>
            {nearbyCities.map((city: string, i) => (
              <p className="py-1">{city}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row space-y-12 lg:space-y-0 justify-between lg:h-64 bg-footer py-20 px-10 relative overflow-x-hidden">
        <div className="">
          <p className="text-lg text-gray-500">Subscribe our newsletter</p>
          <h2 className="text-3xl font-medium">Get email for new sell house</h2>
        </div>
        <div className="flex flex-col lg:flex-row justify-end items-end lg:items-center space-y-3 lg:space-y-0 z-10 w-full lg:w-1/2">
          <div className="flex justify-start lg:pl-20 lg:pr-5 relative items-center w-full lg:w-3/4">
            <FiMail className="text-2xl absolute left-4 lg:left-24 text-gray-600" />
            <input
              type="email"
              className="py-3 pl-14 pr-4 font-medium rounded-full w-full focus:outline-none"
              placeholder="Your email address"
            />
          </div>
          <div className="">
            <PrimaryButton label="Submit" onClick={() => {}} />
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
      <div className="flex flex-col lg:flex-row py-16 px-10 space-y-10 lg:space-y-0">
        <div className="space-y-3">
          <Image
            src="/images/logo_with_name.png"
            alt="Logo"
            width={160}
            height={80}
          />
          <p className="text-gray-700">The best way to find your new house</p>
          <div className="flex space-x-4">
            <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
              <Image
                src="/images/footer/socials/twitter.png"
                alt="twitter icon"
                width={22}
                height={20}
              />
            </div>
            <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
              <Image
                src="/images/footer/socials/fb.png"
                alt="fb icon"
                width={22}
                height={20}
              />
            </div>
            <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
              <Image
                src="/images/footer/socials/insta.png"
                alt="insta icon"
                width={22}
                height={20}
              />
            </div>
            <div className="flex justify-center items-center border w-10 h-10 rounded-full text-gray-500">
              <Image
                src="/images/footer/socials/linkedin.png"
                alt="linkedin icon"
                width={22}
                height={20}
              />
            </div>
          </div>
        </div>
        <div className="flex lg:justify-evenly lg:w-3/4">
          <div className="flex flex-col justify-around lg:flex-row space-y-10 lg:space-y-0 w-1/2">
            <div className="space-y-3">
              <h3 className="font-semibold">Buy House</h3>
              {buyHouseList.map((list: string) => (
                <p className="text-gray-700">{list}</p>
              ))}
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold">Rent House</h3>
              {rentHouseList.map((list: string) => (
                <p className="text-gray-700">{list}</p>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-around lg:flex-row space-y-10 lg:space-y-0 w-1/2">
            <div className="space-y-3">
              <h3 className="font-semibold">Sell House</h3>
              {buyHouseList.map((list: string) => (
                <p className="text-gray-700">{list}</p>
              ))}
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold">Company</h3>
              {companyList.map((list: string) => (
                <p className="text-gray-700">{list}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-8 lg:space-y-0">
        <div className="border-t mx-10 lg:hidden"></div>
        <div className="flex flex-wrap justify-center items-center px-10 space-x-4 text-sm text-gray-700">
          <div className="flex-1 border-t-2 hidden lg:flex"></div>
          <p className="">Terms & Conditions</p>
          <div className="flex items-center space-x-4">
            <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
            <p>Privacy Policy</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="border rounded-full w-1.5 h-1.5 bg-gray-300"></div>
            <p>Cookie Policy</p>
          </div>
          <div className="hidden flex-1 border-t-2 lg:flex"></div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
