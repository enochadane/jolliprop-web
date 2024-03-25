import React from 'react';
import Image from 'next/image';

const About = () => {
  return (
    <div className="flex flex-col lg:flex-row-reverse p-5 lg:p-0">
      <div className="flex flex-col justify-center lg:px-16 lg:w-1/2">
        <h2 className="text-2xl lg:text-4xl font-bold">
          About me
        </h2>
        <p
          className="flex flex-col space-y-4 py-4 text-base lg:text-lg text-custom-gray-800"
          style={{ lineHeight: '19.36px' }}
        >
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </span>
          <span>
            Mauris sit amet placerat justo, sit amet finibus risus. Cras aliquam
            nisl metus, vitae molestie est bibendum sit amet. Pellentesque
            porttitor, lacus nec vestibulum pellentesque, risus magna pretium
            arcu, ut posuere tortor nisl a enim. Etiam tempus, lorem eget
            aliquam tempor,
          </span>
        </p>
      </div>
      <div className="relative h-[333px] lg:h-[450px] lg:w-1/2">
        <Image
          src="/images/place-holders/about.png"
          alt="Listing Image"
          fill
          sizes="100vw"
          className=""
          style={{
            objectFit: 'fill',
          }}
        />
      </div>
    </div>
  );
};

export default About;
