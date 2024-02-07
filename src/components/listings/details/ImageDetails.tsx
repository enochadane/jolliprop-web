import React from 'react';
import Image from 'next/image';

type ImageDetailsProps = {
  photos?: string[];
};

const ImageDetails = ({ photos }: ImageDetailsProps) => {
  const remainingPhotos = photos?.length ? photos?.length - 5 : 0;

  return (
    <div className="flex flex-col lg:flex-row items-center lg:space-x-5">
      <div className="w-full lg:w-2/3">
        {photos && photos.length > 0 && (
          <Image
            src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[0]}`}
            alt="first image"
            width={500}
            height={20}
            className="w-full h-[537px] rounded-xl"
          />
        )}
      </div>

      <div className="flex lg:flex-col space-y-3 w-full lg:w-1/3">
        <div className="2xl:w-2/3 hidden lg:flex">
          {photos && photos.length > 1 && (
            <Image
              src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[1]}`}
              alt="second image"
              width={250}
              height={20}
              className="w-full h-[243px] rounded-lg"
            />
          )}
        </div>

        <div className="flex space-x-3 2xl:w-2/3">
          <div>
            {photos && photos.length > 2 && (
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[2]}`}
                alt="third image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
            )}
          </div>
          <div>
            {photos && photos.length > 3 && (
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[3]}`}
                alt="fourth image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
            )}
          </div>
        </div>

        <div className="flex space-x-3 2xl:w-2/3 ml-3 lg:ml-0">
          <div>
            {photos && photos.length > 4 && (
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[4]}`}
                alt="fifth image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
            )}
          </div>
          {photos && photos.length > 5 && (
            <div className="flex justify-center items-center relative">
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[5]}`}
                alt="sixth image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
              <div className="flex flex-col items-center w-full absolute z-10">
                <Image
                  src="/images/listing/details/image.png"
                  alt="first image"
                  width={36}
                  height={36}
                  // className="w-full h-auto"
                />
                <span className="text-white font-medium text-base">
                  +{photos?.length - 5} Photos
                </span>
              </div>
              <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 rounded-lg"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageDetails;
