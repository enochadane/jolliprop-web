import React from 'react';
import Image from 'next/image';

type Props = {};

const ImageDetails = (props: Props) => {
  return (
    <div className="flex items-center space-x-5">
      <div className="w-2/3">
        <Image
          src="https://complego.com/jolli/images/listing-01.jpg"
          alt="first image"
          width={500}
          height={20}
          className="w-full h-[537px] rounded-xl"
        />
      </div>

      <div className="flex flex-col space-y-3 w-1/3">
        <div className="w-3/4">
          <Image
            src="https://complego.com/jolli/images/listing-01.jpg"
            alt="second image"
            width={250}
            height={20}
            className="w-[312px] h-[243px] rounded-lg"
          />
        </div>

        <div className="flex space-x-3 w-3/4">
          <div>
            <Image
              src="https://complego.com/jolli/images/listing-01.jpg"
              alt="third image"
              width={100}
              height={25}
              className="w-full h-[135px] rounded-lg"
            />
          </div>
          <div>
            <Image
              src="https://complego.com/jolli/images/listing-01.jpg"
              alt="fourth image"
              width={100}
              height={25}
              className="w-full h-[135px] rounded-lg"
            />
          </div>
        </div>

        <div className="flex space-x-3 w-3/4">
          <div>
            <Image
              src="https://complego.com/jolli/images/listing-01.jpg"
              alt="fifth image"
              width={100}
              height={25}
              className="w-full h-[135px] rounded-lg"
            />
          </div>
          <div className="flex items-center relative">
            <Image
              src="https://complego.com/jolli/images/listing-01.jpg"
              alt="sixth image"
              width={100}
              height={25}
              className="w-full h-[135px] rounded-lg"
            />
            <div className="absolute">
              <Image
                src="/images/listing/details/image.png"
                alt="first image"
                width={36}
                height={36}
                // className="w-full h-auto"
              />
              <span className="text-white font-semibold">+40 Photos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageDetails;
