import React from 'react';
import Image from 'next/image';

const buyHouseList = ['Sell a house', 'Sell to rent', 'How it works?'];
const rentHouseList = ['House for rent', 'Apartment for rent', 'How it works?'];
const companyList = ['About us', 'Careers', 'Blog'];

const LogoAndSocials = () => {
  return (
    <div className="flex flex-col lg:flex-row pt-12 pb-8 px-10 space-y-8 lg:space-y-0">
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
        <div className="flex flex-col justify-around lg:flex-row space-y-6 lg:space-y-0 w-1/2">
          <div className="space-y-3">
            <h3 className="font-semibold">Buy House</h3>
            <ul className="list-none space-y-3">
              {buyHouseList.map((list: string) => (
                <li key={list} className="text-gray-700">
                  {list}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold">Rent House</h3>
            <ul className="list-none space-y-3">
              {rentHouseList.map((list: string) => (
                <li key={list} className="text-gray-700">
                  {list}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-around pl-6 lg:flex-row space-y-6 lg:space-y-0 w-1/2">
          <div className="space-y-3">
            <h3 className="font-semibold">Sell House</h3>
            <ul className="list-none space-y-3">
              {buyHouseList.map((list: string) => (
                <li key={list} className="text-gray-700">
                  {list}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold">Company</h3>
            <ul className="list-none space-y-3">
              {companyList.map((list: string) => (
                <li key={list} className="text-gray-700">
                  {list}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoAndSocials;
