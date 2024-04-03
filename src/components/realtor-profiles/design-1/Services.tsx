import React from 'react';
import ServiceCard from '@/components/realtor-profiles/design-1/ServiceCard';

const Services = () => {
  const services = [
    {
      imageURL: '/images/icons/house-list-checkmark.png',
      title: 'Property Listing',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      imageURL: '/images/icons/home-price-increase.png',
      title: 'Property Marketing',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      imageURL: '/images/icons/home-modern-price.png',
      title: 'Property Valuation',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      imageURL: '/images/icons/user-house-message.png',
      title: 'Negotiation and Transaction Management',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
  ];

  return (
    <div className="flex flex-col items-center px-5 max-w-[1440px]">
      <h2 className="text-2xl lg:text-4xl font-bold mb-12">My Services</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:w-3/4">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            imageURL={service.imageURL}
            title={service.title}
            content={service.content}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;
