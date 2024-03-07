import React from 'react';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';

type ImagePreviewProps = {
  photos?: string[];
};

const ImagePreview = ({ photos }: ImagePreviewProps) => {
  const router = useRouter();
  const pathName = usePathname();

  const handleOpenImageViewer = () => {
    router.push(`${pathName}?view=imagelist`);
  };

  return (
    <div className="flex flex-col lg:flex-row items-start lg:space-x-5">
      <div className="w-full lg:w-[70%]">
        {photos && photos.length > 0 && (
          <Image
            src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[0]}`}
            alt="house image"
            width={500}
            height={20}
            className="w-full lg:h-[537px] rounded-xl"
          />
        )}
      </div>

      <div className="flex lg:flex-col space-y-3 w-full lg:w-[30%]">
        <div className="hidden lg:flex">
          {photos && photos.length > 1 && (
            <Image
              src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[1]}`}
              alt="house image"
              width={250}
              height={20}
              className="w-full h-[243px] rounded-lg"
            />
          )}
        </div>

        <div className="hidden lg:flex space-x-3">
          <div className="w-1/2">
            {photos && photos.length > 2 && (
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[2]}`}
                alt="house image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
            )}
          </div>
          <div className="w-1/2">
            {photos && photos.length > 3 && (
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[3]}`}
                alt="house image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
            )}
          </div>
        </div>

        <div className="hidden lg:flex space-x-3">
          <div className="w-1/2">
            {photos && photos.length > 4 && (
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[4]}`}
                alt="house image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
            )}
          </div>
          {photos && photos.length > 5 && (
            <div className="flex justify-center items-center relative w-1/2">
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[5]}`}
                alt="house image"
                width={100}
                height={25}
                className="w-full h-[135px] rounded-lg"
              />
              <button
                className="flex flex-col items-center w-full absolute z-10"
                onClick={handleOpenImageViewer}
              >
                <Image
                  src="/images/listing/details/image.png"
                  alt="image icon"
                  width={36}
                  height={36}
                  // className="w-full h-auto"
                />
                <span className="text-white font-medium text-base">
                  +{photos?.length - 5} Photos
                </span>
              </button>
              <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 rounded-lg"></div>
            </div>
          )}
        </div>

        <div className="flex lg:hidden justify-between space-x-3 w-full">
          {photos &&
            photos.slice(2, 5).map((photo, index) => (
              <div key={index} className="w-1/4">
                <Image
                  src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photo}`}
                  alt={`image-${index + 3}`}
                  width={100}
                  height={25}
                  className="w-full sm:h-[135px] rounded-lg"
                />
              </div>
            ))}

          {photos && photos.length > 5 && (
            <button
              className="flex justify-center items-center relative w-1/4"
              onClick={handleOpenImageViewer}
            >
              <Image
                src={`https://jolliprop-bucket-dev.s3.us-west-2.amazonaws.com/${photos[5]}`}
                alt="house image"
                width={100}
                height={25}
                className="w-full sm:h-[135px] rounded-lg"
              />
              <div className="flex flex-col items-center w-full absolute z-10">
                <Image
                  src="/images/listing/details/image.png"
                  alt="image icon"
                  width={36}
                  height={36}
                  // className="w-5 h-5"
                />
                <span className="text-white font-medium text-xs lg:text-base">
                  +{photos?.length - 5} Photos
                </span>
              </div>
              {/* <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 rounded-lg"></div> */}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImagePreview;
