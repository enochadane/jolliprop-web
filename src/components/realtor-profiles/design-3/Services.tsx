/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { Merriweather } from 'next/font/google';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const Services = () => {
  const services = [
    {
      imageURL: '/images/icons/house-list-checkmark-white.png',
      title: 'Property Listing',
    },
    {
      imageURL: '/images/icons/home-price-increase-white.png',
      title: 'Property Marketing',
    },
    {
      imageURL: '/images/icons/home-modern-price-white.png',
      title: 'Property Valuation',
    },
    {
      imageURL: '/images/icons/user-house-message-white.png',
      title: 'Negotiation Management',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center space-y-10 max-w-[1440px]">
      <div className="">
        <h2
          className={`text-[28px] lg:text-[40px] font-bold ${merriweather.className}`}
        >
          My Real Estate Services
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16 px-5 lg:px-16 py-10 lg:py-20 bg-custom-blue rounded-3xl">
        {services.map((service, index) => (
          <div
            key={service.imageURL}
            className="flex flex-col items-start space-y-5 lg:space-y-10"
          >
            <div className="flex items-center space-x-5 text-white">
              <div className="">
                <img
                  src={service.imageURL}
                  alt={`service icon-${index + 1}`}
                  width={52}
                />
              </div>
              <div className="w-1/2">
                <p className="font-medium text-xl lg:text-2xl">
                  {service.title}
                </p>
              </div>
            </div>
            <p className="text-white text-[1.1rem] lg:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
