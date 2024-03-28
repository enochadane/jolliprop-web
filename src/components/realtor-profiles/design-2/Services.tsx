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
    <div
      className="flex flex-col items-center justify-center space-y-8 lg:space-y-16 py-6 lg:h-[567px]"
      style={{
        backgroundImage: 'url("/images/design_2_services_bg.png")',
        backgroundRepeat: 'repeat-x',
        backgroundPosition: 'center',
      }}
    >
      <div className="">
        <h2
          className={`text-white text-[32px] lg:text-[56px] font-bold ${merriweather.className}`}
        >
          My services
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 lg:gap-8">
        {services.map((service) => (
          <div
            key={service.imageURL}
            className="flex justify-center items-center"
          >
            <div className="flex flex-col items-center px-5 w-[157.5px] md:w-[234px] h-[208px] lg:h-[227px] bg-slate-gray-800 opacity-90 rounded-2xl text-white">
              <div className="flex items-end h-1/2">
                <img src={service.imageURL} alt="filter-icon" height={64} />
              </div>
              <div className="flex items-center h-1/2">
                <p className="font-medium lg:text-2xl text-center">
                  {service.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
