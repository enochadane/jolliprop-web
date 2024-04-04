import React from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const About = () => {
  return (
    <div className="flex flex-col lg:flex-row p-5 max-w-[1440px]">
      <div className="lg:w-1/2 lg:px-10">
        <div className="relative h-[263px] md:h-[482px]">
          <Image
            src="/images/place-holders/george.png"
            alt="Listing Image"
            fill
            sizes="(min-width: 1540px) 720px, (min-width: 1080px) calc(40.91vw + 98px), calc(100vw - 40px)"
            className="absolute inset-0 object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col justify-center mt-5 lg:mt-0 lg:px-16 lg:w-1/2">
        <h2
          className={`text-[32px] lg:text-[56px] font-bold ${merriweather.className}`}
        >
          I’m Verno!
        </h2>
        <p
          className="flex flex-col space-y-4 py-4 text-[1.1rem] lg:text-lg text-graphite-gray"
          style={{ lineHeight: '22.08px' }}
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
    </div>
  );
};

export default About;
