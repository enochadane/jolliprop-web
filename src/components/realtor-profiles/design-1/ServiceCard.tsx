import Image from 'next/image';
import React from 'react';

type ServiceCardProps = {
  imageURL: string;
  title: string;
  content: string;
};

const ServiceCard = ({ imageURL, title, content }: ServiceCardProps) => {
  return (
    <div className="bg-white border rounded-xl shadow-md space-y-4 lg:space-y-8 p-5">
      <div className="flex items-center space-x-5">
        <div className="bg-frost-blue-80 p-2 rounded-full">
          <Image
            src={imageURL}
            alt="filter-icon"
            width={40}
            height={40}
            className="w-full h-auto"
          />
        </div>
        <h2 className="text-lg font-semibold lg:text-2xl lg:font-bold">
          {title}
        </h2>
      </div>
      <p className="text-base lg:text-lg text-custom-gray-800">{content}</p>
    </div>
  );
};

export default ServiceCard;
