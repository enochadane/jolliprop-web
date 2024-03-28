import React from 'react';
import Image from 'next/image';
import { Merriweather } from 'next/font/google';

const merriweather = Merriweather({ subsets: ['latin'], weight: ['700'] });

const About = () => {
  return (
    <div className="flex p-10">
      <div className="flex items-center relative lg:w-1/2">
        <div className="absolute left-20 -right-20 z-10 bg-white p-5">
          <h2 className={`lg:text-[56px] font-bold ${merriweather.className}`}>
            About
          </h2>
          <p className="flex flex-col text-xl text-graphite-gray space-y-8">
            <span>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </span>
            <span>
              Mauris sit amet placerat justo, sit amet finibus risus. Cras
              aliquam nisl metus, vitae molestie est bibendum sit amet.
              Pellentesque porttitor, lacus nec vestibulum pellentesque, risus
              magna pretium arcu.
            </span>
          </p>
        </div>
      </div>
      <div className="relative h-[333px] md:h-[450px] md:max-h-[450px] lg:w-1/2">
        <Image
          src="/images/place-holders/ashley_about.png"
          alt="Listing Image"
          fill
          sizes="(min-width: 1540px) 720px, (min-width: 1080px) calc(40.91vw + 98px), calc(100vw - 40px)"
          className="absolute inset-0 object-cover object-top"
        />
      </div>
    </div>
  );
};

export default About;
